#!/bin/bash

rm processed/*

node csv-xcal-extract-single-channel.js raw/DOWNLINK/CHI-DRIVE-DEC-2022 processed/CHI-DRIVE-DL-NR.csv --nr
node csv-xcal-extract-single-channel.js raw/DOWNLINK/MPLS-DRIVE-MAY-2023 processed/MPLS-DRIVE-DL-NR.csv --nr
node csv-xcal-extract-single-channel.js raw/UPLINK/CHI-DRIVE-DEC-2022 processed/CHI-DRIVE-UL-NR.csv --nr
node csv-xcal-extract-single-channel.js raw/UPLINK/MPLS-DRIVE-NOV-2023 processed/MPLS-DRIVE-UL-NR.csv --nr

node csv-xcal-extract-single-channel.js raw/DOWNLINK/CHI-DRIVE-DEC-2022 processed/CHI-DRIVE-DL-LTE.csv
node csv-xcal-extract-single-channel.js raw/DOWNLINK/MPLS-DRIVE-MAY-2023 processed/MPLS-DRIVE-DL-LTE.csv
node csv-xcal-extract-single-channel.js raw/UPLINK/CHI-DRIVE-DEC-2022 processed/CHI-DRIVE-UL-LTE.csv
node csv-xcal-extract-single-channel.js raw/UPLINK/MPLS-DRIVE-NOV-2023 processed/MPLS-DRIVE-UL-LTE.csv
