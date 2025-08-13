// Historical rainfall data for Singapore (1965-2023)
// Data sourced from data.gov.sg and other references
// This is a simplified dataset for demonstration purposes

const rainfallData = {
    years: [
        1965, 1966, 1967, 1968, 1969, 1970, 1971, 1972, 1973, 1974, 1975, 
        1976, 1977, 1978, 1979, 1980, 1981, 1982, 1983, 1984, 1985, 1986, 
        1987, 1988, 1989, 1990, 1991, 1992, 1993, 1994, 1995, 1996, 1997, 
        1998, 1999, 2000, 2001, 2002, 2003, 2004, 2005, 2006, 2007, 2008, 
        2009, 2010, 2011, 2012, 2013, 2014, 2015, 2016, 2017, 2018, 2019, 
        2020, 2021, 2022, 2023
    ],
    values: [
        2159, 2330, 2528, 2143, 2025, 2285, 2708, 2388, 2852, 2501, 2359,
        2193, 2341, 2181, 2403, 2012, 1770, 2006, 2251, 2342, 2089, 2302,
        2524, 2353, 2120, 2023, 2186, 2466, 2585, 2602, 2359, 2175, 1944,
        2193, 2497, 2295, 2481, 2448, 2346, 2305, 2117, 2256, 2143, 2489,
        2153, 2365, 2525, 2495, 2214, 2340, 1806, 2177, 2040, 2294, 2260,
        2373, 2568, 2833, 2744
    ]
};

// Key rainfall statistics
const rainfallStats = {
    longTermAverage: 2166, // mm, based on 1991-2020 data
    historicalMax: {
        value: 3377, // mm
        year: 1913
    },
    historicalMin: {
        value: 1770, // mm
        year: 1981
    },
    recentTrend: "Variable with an increasing frequency of extreme events"
};

// Regional rainfall distribution (averages)
const regionalData = {
    changi: 2140,
    central: 2245,
    west: 2380,
    north: 2320,
    northeast: 2270
};
