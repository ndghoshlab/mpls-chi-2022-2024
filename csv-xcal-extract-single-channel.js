const agg = require('./lib/aggregator');
const commandParser = require('./lib/command-parser');
const cellHelper = require('./lib/cell-helper');
const logger = require('./lib/logger');
const fs = require('fs');
const path = require('path');

// Process arguments
commandParser.addArgument("input dir", { isMandatory: true });
commandParser.addArgument("is nr", { isFlag: true, keyword: "--nr" });
commandParser.addArgument("output path", { isMandatory: true });
const options = commandParser.parse();

const inputDir = options["input dir"];
const outputPath = options["output path"];
fs.mkdirSync(path.dirname(outputPath), { recursive: true });

const output = {};
const keys = {
    "pci": {
        lte: ["LTE KPI PCell Serving PCI"].concat([...Array(7).keys()].map(i => `LTE KPI SCell[${i+1}] Serving PCI`)),
        nr: ["5G KPI PCell RF Serving PCI"].concat([...Array(7).keys()].map(i => `5G KPI SCell[${i+1}] RF Serving PCI`))
    },
    "ssb": {
        lte: [],
        nr: ["5G KPI PCell RF Serving SSB Idx"].concat([...Array(7).keys()].map(i => `5G KPI SCell[${i+1}] RF Serving SSB Idx`))
    },
    "rsrp": {
        lte: ["LTE KPI PCell Serving RSRP[dBm]"].concat([...Array(7).keys()].map(i => `LTE KPI SCell[${i+1}] Serving RSRP[dBm]`)),
        nr: ["5G KPI PCell RF Serving SS-RSRP [dBm]"].concat([...Array(7).keys()].map(i => `5G KPI SCell[${i+1}] RF Serving SS-RSRP [dBm]`))
    },
    "rsrq": {
        lte: ["LTE KPI PCell Serving RSRQ[dB]"].concat([...Array(7).keys()].map(i => `LTE KPI SCell[${i+1}] Serving RSRQ[dB]`)),
        nr: ["5G KPI PCell RF Serving SS-RSRQ [dB]"].concat([...Array(7).keys()].map(i => `5G KPI SCell[${i+1}] RF Serving SS-RSRQ [dB]`))
    },
    "band": {
        lte: ["LTE KPI PCell Serving Band"].concat([...Array(7).keys()].map(i => `LTE KPI SCell[${i+1}] Serving Band`)),
        nr: ["5G KPI PCell RF Band"].concat([...Array(7).keys()].map(i => `5G KPI SCell[${i+1}] RF Band`))
    },
    "freq": {
        lte: ["LTE KPI PCell Serving EARFCN(DL)"].concat([...Array(7).keys()].map(i => `LTE KPI SCell[${i+1}] Serving EARFCN(DL)`)),
        nr: ["5G KPI PCell RF Frequency [MHz]"].concat([...Array(7).keys()].map(i => `5G KPI SCell[${i+1}] RF Frequency [MHz]`))
    },
    "scs": {
        lte: [],
        nr: ["5G KPI PCell RF Subcarrier Spacing"].concat([...Array(7).keys()].map(i => `5G KPI SCell[${i+1}] RF Subcarrier Spacing`))
    },
    "tput": {
        lte: ["LTE KPI PCell PDSCH Throughput[Mbps]"].concat([...Array(7).keys()].map(i => `LTE KPI SCell[${i+1}] PDSCH Throughput[Mbps]`)),
        nr: ["5G KPI PCell Layer1 PDSCH Throughput [Mbps]"].concat([...Array(7).keys()].map(i => `5G KPI SCell[${i+1}] Layer1 PDSCH Throughput [Mbps]`))
    },
    "bw": {
        lte: ["LTE KPI PCell Serving BandWidth(DL)"].concat([...Array(7).keys()].map(i => `LTE KPI SCell[${i+1}] Serving BandWidth(DL)`)),
        nr: ["5G KPI PCell RF BandWidth"].concat([...Array(7).keys()].map(i => `5G KPI SCell[${i+1}] RF BandWidth`))
    },
    "rb": {
        lte: ["LTE KPI PCell PDSCH PRB Number(Including 0)"].concat([...Array(7).keys()].map(i => `LTE KPI SCell[${i+1}] PDSCH PRB Number(Including 0)`)),
        nr: ["5G KPI PCell Layer1 DL RB Num (Including 0)"].concat([...Array(7).keys()].map(i => `5G KPI SCell[${i+1}] Layer1 DL RB Num (Including 0)`))
    },
    "mcs": {
        lte: ["LTE KPI PCell DL MCS0"].concat([...Array(7).keys()].map(i => `LTE KPI SCell[${i+1}] DL MCS0`)),
        nr: ["5G KPI PCell Layer1 DL MCS (Avg)"].concat([...Array(7).keys()].map(i => `5G KPI SCell[${i+1}] Layer1 DL MCS (Avg)`))
    },
    "modulation": {
        lte: ["LTE KPI PCell DL Modulation0"].concat([...Array(7).keys()].map(i => `LTE KPI SCell[${i+1}] DL Modulation0`)),
        nr: ["5G KPI PCell Layer1 DL Modulation0 Representative Value"].concat([...Array(7).keys()].map(i => `5G KPI SCell[${i+1}] Layer1 DL Modulation0 Representative Value`))
    },
    "bler": {
        lte: ["LTE KPI PCell PDSCH BLER[%]"].concat([...Array(7).keys()].map(i => `LTE KPI SCell[${i+1}] PDSCH BLER[%]`)),
        nr: ["5G KPI PCell Layer1 DL BLER [%]"].concat([...Array(7).keys()].map(i => `5G KPI SCell[${i+1}] Layer1 DL BLER [%]`))
    },
    "pathloss": {
        lte: [],
        nr: ["5G KPI PCell RF Pathloss [dB]"].concat([...Array(7).keys()].map(i => `5G KPI SCell[${i+1}] RF Pathloss [dB]`)),
    },
    "mimo": {
        lte: ["LTE KPI PCell M(Tx) x N(Rx) Ant"].concat([...Array(7).keys()].map(i => `LTE KPI SCell[${i+1}] M(Tx) x N(Rx) Ant`)),
        nr: ["5G KPI PCell Layer1 DL MIMO"].concat([...Array(7).keys()].map(i => `5G KPI SCell[${i+1}] Layer1 DL MIMO`))
    },
    "layer": {
        lte: [],
        nr: ["5G KPI PCell Layer1 DL Layer Num (Avg)"].concat([...Array(7).keys()].map(i => `5G KPI SCell[${i+1}] Layer1 DL Layer Num (Avg)`))
    },
    "cqi": {
        lte: ["LTE KPI PCell WB CQI CW0"].concat([...Array(7).keys()].map(i => `LTE KPI SCell[${i+1}] WB CQI CW0`)),
        nr: ["5G KPI PCell RF CQI"].concat([...Array(7).keys()].map(i => `5G KPI SCell[${i+1}] RF CQI`))
    },
    "ri": {
        lte: ["LTE KPI PCell WB RI"].concat([...Array(7).keys()].map(i => `LTE KPI SCell[${i+1}] WB RI`)),
        nr: ["5G KPI PCell RF RI"].concat([...Array(7).keys()].map(i => `5G KPI SCell[${i+1}] RF RI`))
    },
    "pmi": {
        lte: ["LTE KPI PCell WB PMI 0"].concat([...Array(7).keys()].map(i => `LTE KPI SCell[${i+1}] WB PMI 0`)),
        nr: ["5G KPI PCell RF PMI i(1;1)"].concat([...Array(7).keys()].map(i => `5G KPI SCell[${i+1}] RF PMI i(1;1)`))
    },
    "pmi12": {
        lte: [],
        nr: ["5G KPI PCell RF PMI i(1;2)"].concat([...Array(7).keys()].map(i => `5G KPI SCell[${i+1}] RF PMI i(1;2)`))
    },
    "pmi13": {
        lte: [],
        nr: ["5G KPI PCell RF PMI i(1;3)"].concat([...Array(7).keys()].map(i => `5G KPI SCell[${i+1}] RF PMI i(1;3)`))
    },
    "pmi2": {
        lte: [],
        nr: ["5G KPI PCell RF PMI i(2)"].concat([...Array(7).keys()].map(i => `5G KPI SCell[${i+1}] RF PMI i(2)`))
    },
    "ultput": {
        lte: ["LTE KPI PCell PUSCH Throughput[Mbps]"].concat([...Array(7).keys()].map(i => `LTE KPI SCell[${i+1}] PUSCH Throughput[Mbps]`)),
        nr: ["5G KPI PCell Layer1 PUSCH Throughput [Mbps]"].concat([...Array(7).keys()].map(i => `5G KPI SCell[${i+1}] Layer1 PUSCH Throughput [Mbps]`))
    },
    "ulrb": {
        lte: ["LTE KPI PCell PUSCH PRB Number(Including 0)"].concat([...Array(7).keys()].map(i => `LTE KPI SCell[${i+1}] PUSCH PRB Number(Including 0)`)),
        nr: ["5G KPI PCell Layer1 UL RB Num (Including 0)"].concat([...Array(7).keys()].map(i => `5G KPI SCell[${i+1}] Layer1 UL RB Num (Including 0)`))
    },
    "ulmcs": {
        lte: ["LTE KPI PCell UL MCS"].concat([...Array(7).keys()].map(i => `LTE KPI SCell[${i+1}] UL MCS`)),
        nr: ["5G KPI PCell Layer1 UL MCS (Avg)"].concat([...Array(7).keys()].map(i => `5G KPI SCell[${i+1}] Layer1 UL MCS (Avg)`))
    },
    "ulmodulation": {
        lte: ["LTE KPI PCell UL Modulation"].concat([...Array(7).keys()].map(i => `LTE KPI SCell[${i+1}] UL Modulation`)),
        nr: ["5G KPI PCell Layer1 UL Modulation Representative Value"].concat([...Array(7).keys()].map(i => `5G KPI SCell[${i+1}] Layer1 UL Modulation Representative Value`))
    },
    "ulbler": {
        lte: ["LTE KPI PCell PUSCH BLER[%]"].concat([...Array(7).keys()].map(i => `LTE KPI SCell[${i+1}] PUSCH BLER[%]`)),
        nr: ["5G KPI PCell Layer1 UL BLER [%]"].concat([...Array(7).keys()].map(i => `5G KPI SCell[${i+1}] Layer1 UL BLER [%]`))
    },
    "ulmimo": {
        lte: [],
        nr: ["5G KPI PCell Layer1 UL MIMO"].concat([...Array(7).keys()].map(i => `5G KPI SCell[${i+1}] Layer1 UL MIMO`))
    },
    "ullayer": {
        lte: [],
        nr: ["5G KPI PCell Layer1 UL Layer Num (Avg)"].concat([...Array(7).keys()].map(i => `5G KPI SCell[${i+1}] Layer1 UL Layer Num (Avg)`))
    },
    "ulpower": {
        lte: ["LTE KPI PCell PUSCH Power[dBm]"].concat([...Array(7).keys()].map(i => `LTE KPI SCell[${i+1}] PUSCH Power[dBm]`)),
        nr: ["5G KPI PCell RF PUSCH Power [dBm]"].concat([...Array(7).keys()].map(i => `5G KPI SCell[${i+1}] RF PUSCH Power [dBm]`))
    },
}
const net = options["is nr"] ? "nr" : "lte";

const opFilter = [ "AT&T", "T-Mobile", "Verizon" ];

agg.callbackCsvRecursive(inputDir, data => {
    const header = data.headerObj;
    const csv = data.csv;

    logger.i(`Processing... ${data.path}`);

    let op = "";

    for (const row of csv) {
        tempOp = row[header["Smart Phone Android System Info Operator"]];
        if (opFilter.includes(tempOp)) {
            op = tempOp;
        } else if (tempOp !== "" || op === "") {
            continue;
        }

        if (output[op] === undefined) {
            output[op] = []
        }
        const timestamp = row[header["TIME_STAMP"]];
        const lat = (row[header["Lat"]] < 10 && row[header["Lat"]] > -10) ? row[header["Lat"]] * 10 : row[header["Lat"]];
        const lng = (row[header["Lon"]] < 18 && row[header["Lon"]] > -18) ? row[header["Lon"]] * 10 : row[header["Lon"]];
        const tech = row[header["Event Technology"]];
        const ca = row[header["Event Technology(Band)"]];

        let hasValue = {};
        const temp = {};
        for (const key in keys) {
            for (const currCellKey of keys[key][net]) {
                // console.log(currCellKey)
                let cell = currCellKey.match(/[PS][cC]ell(\[\d\])?/)[0];
                if (cell === "Pcell") {
                    cell = "PCell";
                }
                if (temp[cell] === undefined) {
                    temp[cell] = {
                        timestamp: timestamp,
                        lat: lat,
                        lng: lng,
                        operator: op,
                        tech: tech,
                        ca: ca,
                        cell: cell
                    };
                }
                temp[cell][key] = header[currCellKey] === undefined ? "" :
                                row[header[currCellKey]];
                if (temp[cell][key] !== ""){
                    hasValue[cell] = hasValue[cell] || true;
                }
            }
        }
        for (const cell in temp) {
            if (hasValue[cell]) {
                // console.log(cell, temp[cell])
                output[op].push(temp[cell]);
            }
        }

    }
});

logger.d(output);

for (const op in output) {
    let outputStr = "";
    output[op].sort((a, b) => {
        if (a.timestamp < b.timestamp) {
            return -1;
        }
        if (a.timestamp > b.timestamp) {
            return 1;
        }
        return 0;
    });
    outputStr = `timestamp,lat,lng,operator,tech,ca,cell,${Object.keys(keys).join(",")}\n`;
    for (const entry of output[op]) {
        // outputStr += `${Object.values(entry).join(",")}\n`;
        outputStr += `${entry.timestamp},${entry.lat},${entry.lng},${entry.operator},${entry.tech},${entry.ca},${entry.cell}`;
        for (const key in keys) {
            if (key === "freq" && net === "lte") {
                outputStr += `,${cellHelper.earfcnToFreq(parseInt(entry[key]))}`
            } else if (entry[key] === undefined) {
                outputStr += `,`;
            } else {
                outputStr += `,${entry[key]}`;
            }
        }
        outputStr += `\n`;
    }

    logger.d(outputStr);
    let outputPathCurr = outputPath.replace(/\.csv$/, `-${op}.csv`);
    logger.i(`Writing to ${outputPathCurr} ...`);
    fs.writeFileSync(outputPathCurr, outputStr);
}

logger.i(`DONE!`);
