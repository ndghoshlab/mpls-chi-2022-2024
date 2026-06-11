A Comprehensive Real-World Evaluation of 5G Improvements over 4G in Low- and Mid-Bands
======================================================================================

A dataset containing cellular network performance measurements collected in Chicago, IL,
and Minneapolis, MN, in 2022-2024.

Mirror of [IEEE DataPort entry](https://dx.doi.org/10.21227/64wp-sy79).
[Dataset citation](dataset.bib).

Published paper:
> M. I. Rochman, W. Ye, Z. -L. Zhang and M. Ghosh, "A Comprehensive Real-World Evaluation
> of 5G Improvements Over 4G in Low- and Mid-Bands," in IEEE Transactions on Cognitive
> Communications and Networking, vol. 11, no. 3, pp. 1427-1441, June 2025,
> doi: 10.1109/TCCN.2025.3558062.

[IEEE Xplore link](https://doi.org/10.1109/TCCN.2025.3558062). [Paper BibTeX](paper.bib).

# Data Collection

* **Methodology:** Network performance data collected using cellular-enabled smartphones.
* **Location and period:**
    * Chicago, IL, Dec 2022 (Downlink and Uplink)
    * Minneapolis, MN, May 2023 (Downlink)
    * Minneapolis, MN, Nov 2023 (Uplink)
    * Minneapolis, MN, Mar 2024 (Ping)
* **Sampling:** Data collected while driving using XCAL, sampled over 1s by averaging
  numeric data and finding the mode of discrete data.

# Dataset Structure

````
plots/ : figures generated from Jupyter notebook.
lib/ : libraries used in the nodejs script.
processed/ : Processed CSVs containing individual cells on each row.
raw/ : Raw CSVs taken from XCAP-M (XCAL dataset viewer).
+-- DOWNLINK/ : Raw downlink CSVs.
|   +-- CHI-DRIVE-DEC-2022/
|   |   +-- AIRPORT/ : Downlink data taken around the Midway Airport.
|   |   +-- CHICAGOLOOP/ : Downlink data taken in downtown Chicago area (the Loop).
|   |   +-- CHI-TO-MN/ : Downlink data taken during drive from Minneapolis to Chicago.
|   +-- MPLS-DRIVE-MAY-2023/
|       +-- BELTWAY/ : Downlink data taken during drive around Minneapolis beltway.
|       +-- DINKYTOWN/ : Downlink data taken in Dinkytown (suburban area).
|       +-- DOWNTOWN/ : Downlink data taken in downtown Minneapolis.
+-- PING/ : Raw ping CSVs measuring latency to the specified IP addresses, varying T-Mobile
|   |       modes (5G SA, 5G NSA, 4G) and bands (n41, n71, b41, b12).
|   +-- MPLS-DRIVE-MAR-2024/
|       +-- Ping-Google/ : Ping data targetting Google DNS server (8.8.8.8).
|       +-- Ping-LocalZone/ : Ping data targetting AWS Local Zone IP.
+-- UPLINK/ : Raw uplink CSVs. 
    +-- CHI-DRIVE-DEC-2022/
    |   +-- CHICAGOLOOP/ : Uplink data taken in downtown Chicago area (the Loop). 
    |   +-- MN-TO-CHI/ : Uplink data taken during drive from Chicago to Minneapolis.
    +-- MPLS-DRIVE-MAY-2023/: Uplink data taken in downtown Minneapolis.
batch-csv-xcal-extract-single-channel.sh : Batch script that calls csv-xcal-extract-single-channel.js.
                                           to extract all CSV files in the raw folder.
csv-xcal-extract-single-channel.js : nodejs script to extract individual P/SCells from a raw CSV.
plots.zip : Jupyter notebook for data visualization and figures, compressed to allow GitHub hosting.
````

## Processed CSVs' data fields

* **timestamp:** Date and time of measurement (YYYY-MM-DD HH:MM:SS.ssssss).
* **lat:**  GPS Latitude.
* **lng:** GPS Longitude.
* **operator:** Network operator (ATT, Verizon, T-Mobile).
* **tech:** Radio technology (LTE, NR).
* **ca:** List of aggregated bands.
* **cell:** CA designation (PCell, SCell).
* **pci:** Physical Cell Indicator
* **ssb:** SSB Index, only available for NR channels.
* **rsrp:** RSRP for LTE, or SS-RSRP for NR.
* **rsrq:** RSRQ for LTE, or SS-RSRQ for NR.
* **band:** Band number designation.
* **freq:** Channel center frequency in MHz.
* **scs:** Sub-carrier spacing in kHz, only available for NR channels.
* **tput:** PHY layer downlink throughput.
* **bw:** Bandwidth in MHz.
* **rb:** Average downlink RB over 1s.
* **mcs:** Average downlink MCS over 1s.
* **modulation:** Mode of downlink modulation over 1s.
* **bler:** Average downlink block error rate over 1s.
* **pathloss:** Pathloss in dB.
* **mimo:** Downlink MIMO mode.
* **layer:** Average number of downlink MIMO layers over 1s.
* **cqi:** Average channel quality indicator over 1s.
* **ri:** Rank index.
* **pmi:** Precoding Matrix Index i(1;1).
* **pmi12:** Precoding Matrix Index i(1;2).
* **pmi13:** Precoding Matrix Index i(1;3).
* **pmi2:** Precoding Matrix Index i(2).
* **ultput:** PHY layer uplink throughput.
* **ulrb:** Average uplink RB over 1s.
* **ulmcs:** Average uplink MCS over 1s.
* **ulmodulation:** Mode of uplink modulation over 1s.
* **ulbler:** Average uplink block error rate over 1s.
* **ulmimo:** Uplink MIMO mode.
* **ullayer:** Average number of uplink MIMO layers over 1s.
* ulpower: Average PUSCH transmit power in dBm.
