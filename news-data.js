/* Raider Labs: In the News (data for news.html).
   Newest week first. To add a week: put its stories at the TOP of the array.
   Each story: id, week (YYYY-MM-DD, the Sunday it was added), date (event date),
   title, summary, numbers[] (each with its source link and date), concept{title,html},
   hook{prompt, parts[{label, answer, tol, unit, signHint?}], worked}, hides, evidence,
   investigate, related[{href, label}].
   Rules: every number has a source and date; label company-reported figures;
   name agencies and programs, never parties; no em dashes. */
window.RAIDER_NEWS = [
 {
  "id": "china-bev-outsell-combustion-2026",
  "week": "2026-12-20",
  "date": "2026-12-10",
  "title": "In China, fully electric cars outsold gasoline and diesel cars over a whole year for the first time",
  "summary": "Ember's data show battery-electric cars were 41% of new car registrations in China in the 12 months to November 2026, just ahead of petrol, diesel and conventional hybrid cars combined at 40%. In November alone, electric cars outsold combustion cars nearly two to one.",
  "numbers": [
   "12 months to November 2026: battery-electric cars 41% of new car registrations; petrol, diesel and conventional hybrid cars combined 40% (<a href=\"https://ember-energy.org/latest-updates/fully-electric-cars-outsell-combustion-cars-in-china-for-the-first-time-over-a-12-month-period\" target=\"_blank\" rel=\"noopener\">Ember, Dec 10, 2026</a>; <a href=\"https://electrek.co/2026/12/11/fully-electric-cars-just-outsold-ice-cars-in-china-over-12-months/\" target=\"_blank\" rel=\"noopener\">Electrek, Dec 11, 2026</a>).",
   "November 2026: a record 899,000 battery-electric cars vs 471,000 combustion cars (<a href=\"https://ember-energy.org/latest-updates/fully-electric-cars-outsell-combustion-cars-in-china-for-the-first-time-over-a-12-month-period\" target=\"_blank\" rel=\"noopener\">Ember, Dec 10, 2026</a>).",
   "Battery-electric cars first outsold combustion cars in a single month in April 2026; the combustion share has fallen from 52% in December 2024 to 40% (<a href=\"https://ember-energy.org/latest-updates/fully-electric-cars-outsell-combustion-cars-in-china-for-the-first-time-over-a-12-month-period\" target=\"_blank\" rel=\"noopener\">Ember, Dec 10, 2026</a>).",
   "Plug-in hybrids stayed around 20% of the market (<a href=\"https://ember-energy.org/latest-updates/fully-electric-cars-outsell-combustion-cars-in-china-for-the-first-time-over-a-12-month-period\" target=\"_blank\" rel=\"noopener\">Ember, Dec 10, 2026</a>).",
   "January to November 2026: overall car sales fell 22% from a year earlier, and battery-electric sales fell 2.7% (<a href=\"https://ember-energy.org/latest-updates/fully-electric-cars-outsell-combustion-cars-in-china-for-the-first-time-over-a-12-month-period\" target=\"_blank\" rel=\"noopener\">Ember, Dec 10, 2026</a>); Electrek notes China cut its purchase-tax break for EVs to a 50% reduction in 2026 (<a href=\"https://electrek.co/2026/12/11/fully-electric-cars-just-outsold-ice-cars-in-china-over-12-months/\" target=\"_blank\" rel=\"noopener\">Electrek, Dec 11, 2026</a>).",
   "Ember estimates China's electric car fleet displaces about 319 million barrels of crude oil a year, worth $31.6 billion at $99 a barrel (<a href=\"https://ember-energy.org/latest-updates/fully-electric-cars-outsell-combustion-cars-in-china-for-the-first-time-over-a-12-month-period\" target=\"_blank\" rel=\"noopener\">Ember, Dec 10, 2026</a>).",
   "Worldwide, 2.26 million EVs were sold in November 2026, the year's highest month (<a href=\"https://electrek.co/2026/12/09/global-ev-sales-hit-a-2026-high-as-plug-in-hybrids-stumble/\" target=\"_blank\" rel=\"noopener\">Electrek, reporting Benchmark Mineral Intelligence, Dec 9, 2026</a>)."
  ],
  "concept": {
   "title": "Where the energy goes: engines vs motors",
   "html": "A barrel of crude oil holds about 6.1 billion joules of chemical energy. A gasoline engine turns only about 20% to 30% of the fuel's energy into motion; the rest leaves as <b>heat</b> in the exhaust and radiator. An electric motor turns roughly 85% to 90% of the battery's energy into motion. So an EV needs far less energy per kilometer at the wheels' end, although the power plant that made its electricity also loses energy as heat. Energy divided by time is <b>power</b>: spreading a year's oil energy over the seconds in a year gives an average power in watts."
  },
  "hook": {
   "prompt": "Use the Ember figures plus the teaching value of 6.1 GJ (6.1 &times; 10<sup>9</sup> J) per barrel and 365 days in a year.",
   "parts": [
    {
     "label": "(a) In November, how many electric cars were sold per combustion car (899,000 vs 471,000)? Two decimals.",
     "answer": 1.91,
     "tol": 0.01,
     "unit": "to 1"
    },
    {
     "label": "(b) How much chemical energy is in 319 million barrels, in exajoules (1 EJ = 10<sup>18</sup> J)? Two decimals.",
     "answer": 1.95,
     "tol": 0.01,
     "unit": "EJ"
    },
    {
     "label": "(c) Spread evenly over a year, what average power is that, in gigawatts?",
     "answer": 61.7,
     "tol": 0.3,
     "unit": "GW"
    }
   ],
   "worked": "(a) 899,000 &divide; 471,000 = <b>1.91</b> to 1. (b) 3.19 &times; 10<sup>8</sup> &times; 6.1 &times; 10<sup>9</sup> J = 1.946 &times; 10<sup>18</sup> J = <b>1.95 EJ</b>. (c) A year is 365 &times; 86,400 = 3.1536 &times; 10<sup>7</sup> s. 1.946 &times; 10<sup>18</sup> &divide; 3.1536 &times; 10<sup>7</sup> = 6.17 &times; 10<sup>10</sup> W = <b>61.7 GW</b>, the output of dozens of large power plants. Most of it would have become waste heat in engines."
  },
  "hides": "Registrations count new cars, not the cars on the road; most of China's fleet still burns fuel. Much of China's electricity still comes from coal, so EVs move emissions to power plants rather than removing them. The oil figure is Ember's estimate and depends on assumed driving and fuel use. Total car sales fell 22%, so part of the share shift is combustion sales falling faster. The 6.1 GJ per barrel is a teaching value.",
  "evidence": "Moderate to strong: registration data compiled by Ember, an independent energy think tank, read on Ember's own release and in trade press. Electrek describes the oil savings as from \"BEVs and PHEVs\", while Ember says \"electric car fleet\"; Ember's wording is used.",
  "investigate": "Open <a href=\"https://ember-energy.org/data/ev-sales-tracker/?entity=China\" target=\"_blank\" rel=\"noopener\">Ember's EV sales tracker</a>. Pick another country and find the month its battery-electric share was highest.",
  "related": [
   {
    "href": "index.html#power",
    "label": "Work and power"
   },
   {
    "href": "index.html#workenergy",
    "label": "Work into energy"
   }
  ]
 },
 {
  "id": "us-solar-300-gw-2026",
  "week": "2026-12-13",
  "date": "2026-12-07",
  "title": "US solar passes 300 gigawatts, and Texas is now the top solar state",
  "summary": "The US topped 300 GW of installed solar capacity in the third quarter of 2026, adding 10.4 GW in three months. Texas passed California for the most solar capacity.",
  "numbers": [
   "The US topped 300 GW of installed solar capacity (measured in DC) in Q3 2026 (<a href=\"https://electrek.co/2026/12/07/us-solar-just-hit-300-gw-it-could-double-in-five-years/\" target=\"_blank\" rel=\"noopener\">Electrek, reporting SEIA and Wood Mackenzie, Dec 7, 2026</a>).",
   "The US added 10.4 GW of solar in Q3 2026 (<a href=\"https://electrek.co/2026/12/07/us-solar-just-hit-300-gw-it-could-double-in-five-years/\" target=\"_blank\" rel=\"noopener\">Electrek, reporting SEIA and Wood Mackenzie, Dec 7, 2026</a>), after 11.4 GW in Q2 2026 (<a href=\"https://seia.org/research-resources/solar-market-insight-report-q3-2026/\" target=\"_blank\" rel=\"noopener\">SEIA and Wood Mackenzie, Solar Market Insight Q3 2026 (Q2 data), Sept 10, 2026</a>).",
   "Texas passed California to become the largest solar state by total capacity; Texas installed 6.6 GW through September, and Arizona added 1.5 GW in its biggest quarter ever (<a href=\"https://electrek.co/2026/12/07/us-solar-just-hit-300-gw-it-could-double-in-five-years/\" target=\"_blank\" rel=\"noopener\">Electrek, reporting SEIA and Wood Mackenzie, Dec 7, 2026</a>).",
   "Solar plus storage made up 76% of new power capacity in the first nine months of 2026 (<a href=\"https://electrek.co/2026/12/07/us-solar-just-hit-300-gw-it-could-double-in-five-years/\" target=\"_blank\" rel=\"noopener\">Electrek, reporting SEIA and Wood Mackenzie, Dec 7, 2026</a>).",
   "Wood Mackenzie expects total US solar capacity to double over the next five years, with a modest dip in yearly installs from 2029 (<a href=\"https://electrek.co/2026/12/07/us-solar-just-hit-300-gw-it-could-double-in-five-years/\" target=\"_blank\" rel=\"noopener\">Electrek, reporting SEIA and Wood Mackenzie, Dec 7, 2026</a>).",
   "Residential solar had its weakest quarter in six years (<a href=\"https://electrek.co/2026/12/07/us-solar-just-hit-300-gw-it-could-double-in-five-years/\" target=\"_blank\" rel=\"noopener\">Electrek, reporting SEIA and Wood Mackenzie, Dec 7, 2026</a>)."
  ],
  "concept": {
   "title": "Power is not energy: capacity factor",
   "html": "A <b>gigawatt (GW)</b> is a rate of energy flow, like a pipe's width. <b>Energy</b> is power &times; time, in watt-hours. A 300 GW fleet only makes 300 GW at noon on a clear day. Averaged over day, night, clouds and winter, solar panels produce a fraction of their rating. That fraction is the <b>capacity factor</b>: energy per year = rated power &times; 8,760 h &times; capacity factor. Panel <b>efficiency</b> is a different idea: the share of sunlight hitting a panel (about 1,000 W/m<sup>2</sup> at full sun) that becomes electricity."
  },
  "hook": {
   "prompt": "Teaching assumptions: a 20% capacity factor, 1,000 W/m<sup>2</sup> of full sunlight, 20% panel efficiency, and 400 W panels.",
   "parts": [
    {
     "label": "(a) How much energy would 300 GW of solar make in a year at a 20% capacity factor, in terawatt-hours? One decimal.",
     "answer": 525.6,
     "tol": 1,
     "unit": "TWh"
    },
    {
     "label": "(b) How many square kilometers of panels does Q3's 10.4 GW need, at 1,000 W/m² and 20% efficiency?",
     "answer": 52,
     "tol": 0.5,
     "unit": "km²"
    },
    {
     "label": "(c) How many 400 W panels make up 10.4 GW, in millions?",
     "answer": 26,
     "tol": 0.1,
     "unit": "million panels"
    }
   ],
   "worked": "(a) 300 GW &times; 8,760 h &times; 0.20 = 525,600 GWh = <b>525.6 TWh</b>. (b) Each m<sup>2</sup> makes 1,000 &times; 0.20 = 200 W at full sun. 10.4 &times; 10<sup>9</sup> W &divide; 200 W/m<sup>2</sup> = 5.2 &times; 10<sup>7</sup> m<sup>2</sup> = <b>52 km<sup>2</sup></b> of panel surface (real farms need more land for spacing). (c) 10.4 &times; 10<sup>9</sup> &divide; 400 = 2.6 &times; 10<sup>7</sup>, or <b>26 million panels</b> in one quarter."
  },
  "hides": "Capacity (GW) is not electricity made (GWh). Solar's capacity is counted in DC, the panels' rating, which is higher than the AC power that reaches the grid. A record total can come with a slowdown: Q3 additions were lower than Q2's, and home solar had its weakest quarter in six years. The five-year forecast is a projection that depends on tax-credit rules and prices.",
  "evidence": "Moderate: an industry market report (SEIA, a trade association, with the analytics firm Wood Mackenzie), read through trade press; the Q4 report page itself could not be opened, so the 300 GW and 10.4 GW figures come from Electrek.",
  "investigate": "Use the <a href=\"https://www.eia.gov/electricity/data/browser/\" target=\"_blank\" rel=\"noopener\">EIA Electricity Data Browser</a> to find how much electricity solar actually generated in Texas and California last year. Divide by each state's capacity times 8,760 h to estimate a real capacity factor.",
  "related": [
   {
    "href": "index.html#power",
    "label": "Work and power"
   },
   {
    "href": "index.html#photoelectric",
    "label": "The photoelectric effect: light as photons"
   }
  ]
 },
 {
  "id": "colorado-arroyo-2-solar-2026",
  "week": "2026-12-13",
  "date": "2026-12-03",
  "title": "Colorado: the state's largest solar farm starts sending power from Pueblo County",
  "summary": "Xcel Energy announced that its 335-megawatt Arroyo 2 Solar project in Pueblo County began commercial operation. It connects at the Comanche substation and will take over the grid connection of a coal unit when that unit retires.",
  "numbers": [
   "Arroyo 2 is a 335 MW solar project in Pueblo County; Xcel announced on Dec 3 that it had started sending power to the grid (<a href=\"https://electrek.co/2026/12/04/colorados-largest-solar-farm-is-now-online/\" target=\"_blank\" rel=\"noopener\">Electrek, Dec 4, 2026</a>).",
   "It is the largest operating solar farm in Colorado and the 27th largest in the US, per Xcel (<a href=\"https://now.solar/2026/12/05/xcel-energy-begins-operating-the-largest-solar-farm-in-colorado-delivering-carbon-free-energy-ark-valley-voice/\" target=\"_blank\" rel=\"noopener\">Ark Valley Voice via Now.Solar, Dec 4, 2026</a>).",
   "It interconnects at Pueblo's Comanche substation and will take over the grid connection of Comanche Unit 2 (coal) once that unit retires (<a href=\"https://electrek.co/2026/12/04/colorados-largest-solar-farm-is-now-online/\" target=\"_blank\" rel=\"noopener\">Electrek, Dec 4, 2026</a>).",
   "About 500 local construction jobs, plus several operations jobs (<a href=\"https://now.solar/2026/12/05/xcel-energy-begins-operating-the-largest-solar-farm-in-colorado-delivering-carbon-free-energy-ark-valley-voice/\" target=\"_blank\" rel=\"noopener\">Ark Valley Voice via Now.Solar, Dec 4, 2026</a>).",
   "About $765,000 a year in property taxes and an estimated $27 million in local tax revenue over the project's life (<a href=\"https://now.solar/2026/12/05/xcel-energy-begins-operating-the-largest-solar-farm-in-colorado-delivering-carbon-free-energy-ark-valley-voice/\" target=\"_blank\" rel=\"noopener\">Ark Valley Voice via Now.Solar, Dec 4, 2026</a>).",
   "Completed on time and on budget, per the utility (<a href=\"https://now.solar/2026/12/05/xcel-energy-begins-operating-the-largest-solar-farm-in-colorado-delivering-carbon-free-energy-ark-valley-voice/\" target=\"_blank\" rel=\"noopener\">Ark Valley Voice via Now.Solar, Dec 4, 2026</a>)."
  ],
  "concept": {
   "title": "From megawatts to homes: energy = power × time",
   "html": "A plant's <b>rating</b> (335 MW) is its power at full output. To estimate the <b>energy</b> it makes in a year, multiply by the hours in a year (8,760) and by the <b>capacity factor</b>, the average fraction of full output once nights, clouds, winter and sun angle are counted. Then divide by how much one home uses in a year to get \"homes powered\". Each step adds an assumption, so \"powers X homes\" is always an estimate. Reusing a coal plant's grid connection matters too: power lines and transformers already built to carry hundreds of megawatts can carry solar power instead."
  },
  "hook": {
   "prompt": "Teaching assumptions: a 25% capacity factor and 10,000 kWh per home per year.",
   "parts": [
    {
     "label": "(a) How much energy would 335 MW make in a year at a 25% capacity factor, in GWh? Round to the nearest whole number.",
     "answer": 734,
     "tol": 2,
     "unit": "GWh"
    },
    {
     "label": "(b) About how many homes is that, at 10,000 kWh each? Round to the nearest hundred.",
     "answer": 73400,
     "tol": 200,
     "unit": "homes"
    },
    {
     "label": "(c) $27 million in lifetime taxes at $765,000 a year implies what project life? One decimal.",
     "answer": 35.3,
     "tol": 0.2,
     "unit": "years"
    }
   ],
   "worked": "(a) 335 MW &times; 8,760 h &times; 0.25 = 733,650 MWh = <b>about 734 GWh</b>. (b) 733,650,000 kWh &divide; 10,000 kWh = 73,365, or <b>about 73,400 homes</b>. (c) $27,000,000 &divide; $765,000 = <b>35.3 years</b>, a reasonable life for a solar farm, so the two tax numbers agree."
  },
  "hides": "The coverage does not say whether 335 MW is the AC grid rating or the DC panel rating, and gives no capacity factor, acreage or homes figure, so the hook uses teaching assumptions. \"Largest\" and \"27th largest\" are the utility's own claims. A solar farm makes power only in daylight; the coverage did not mention batteries.",
  "evidence": "Moderate: a utility announcement reported by trade press and a local outlet; Xcel's own release was not opened.",
  "investigate": "Look up Colorado on the <a href=\"https://www.eia.gov/electricity/data/browser/\" target=\"_blank\" rel=\"noopener\">EIA Electricity Data Browser</a>. What share of the state's electricity came from solar last year, and how has it changed in five years?",
  "related": [
   {
    "href": "index.html#power",
    "label": "Work and power"
   },
   {
    "href": "index.html#circuit",
    "label": "Circuit builder: series, parallel and Ohm’s law"
   }
  ]
 },
 {
  "id": "us-storage-200-gwh-2026",
  "week": "2026-11-22",
  "date": "2026-11-17",
  "title": "US battery storage passes 200 gigawatt-hours, with a record number of states setting records",
  "summary": "The Solar Energy Industries Association (SEIA) and Benchmark Mineral Intelligence reported that installed US energy storage, almost all of it lithium-ion batteries, has passed 200 gigawatt-hours. Batteries let solar power captured at noon be used after sunset.",
  "numbers": [
   "Installed US energy storage has passed 200 gigawatt-hours (GWh) (<a href=\"https://www.powermag.com/u-s-exceeds-200-gwh-of-installed-energy-storage-capacity/\" target=\"_blank\" rel=\"noopener\">POWER Magazine, reporting the SEIA and Benchmark Mineral Intelligence outlook, Nov 17, 2026</a>).",
   "14.3 GWh was added in July to September 2026: 12.2 GWh utility-scale, 1.3 GWh commercial and industrial, 746 MWh residential (<a href=\"https://www.powermag.com/u-s-exceeds-200-gwh-of-installed-energy-storage-capacity/\" target=\"_blank\" rel=\"noopener\">POWER Magazine, reporting the SEIA and Benchmark Mineral Intelligence outlook, Nov 17, 2026</a>).",
   "48.3 GWh was added in the first nine months of 2026, up 20% from the same months of 2025 (<a href=\"https://www.powermag.com/u-s-exceeds-200-gwh-of-installed-energy-storage-capacity/\" target=\"_blank\" rel=\"noopener\">POWER Magazine, reporting the SEIA and Benchmark Mineral Intelligence outlook, Nov 17, 2026</a>).",
   "The forecast for total US storage in 2030 was raised 3.7% to 708 GWh (<a href=\"https://www.powermag.com/u-s-exceeds-200-gwh-of-installed-energy-storage-capacity/\" target=\"_blank\" rel=\"noopener\">POWER Magazine, reporting the SEIA and Benchmark Mineral Intelligence outlook, Nov 17, 2026</a>).",
   "Top states for utility-scale storage added in Q3: Texas 12.3 GWh, Arizona 7.7 GWh, California 6.8 GWh; eleven states set records (<a href=\"https://www.powermag.com/u-s-exceeds-200-gwh-of-installed-energy-storage-capacity/\" target=\"_blank\" rel=\"noopener\">POWER Magazine, reporting the SEIA and Benchmark Mineral Intelligence outlook, Nov 17, 2026</a>). These state totals are as reported and may count a longer period than one quarter.",
   "The EIA expects large US battery power capacity to grow from 28.9 gigawatts (GW) in 2025 to 66 GW by the end of 2026 (<a href=\"https://www.energycentral.com/energy-biz/post/seia-eia-doe-storage-and-solar-soars-coal-contracts-emMzuD4OIqcZ4Kf\" target=\"_blank\" rel=\"noopener\">Energy Central, quoting the EIA Short-Term Energy Outlook, Nov 18, 2026</a>)."
  ],
  "concept": {
   "title": "Energy is not power: GWh vs GW",
   "html": "<b>Power</b> (watts) is how fast energy flows; <b>energy</b> (watt-hours or joules) is how much. They are linked by E = P &times; t. A battery rated 100 MW and 400 MWh can deliver 100 MW for 4 hours. Storage capacity is reported in GWh, while the size of power plants is reported in GW, so news stories often mix them up. 1 Wh = 3,600 J, so 1 GWh = 3.6 &times; 10<sup>12</sup> J."
  },
  "hook": {
   "prompt": "Use the reported numbers. Part (b) assumes, as a teaching example, that the new batteries are all 4-hour batteries.",
   "parts": [
    {
     "label": "(a) How many joules is 200 GWh? Give the answer in units of 10<sup>14</sup> J.",
     "answer": 7.2,
     "tol": 0.05,
     "unit": "&times; 10<sup>14</sup> J"
    },
    {
     "label": "(b) If the 14.3 GWh added in Q3 were all 4-hour batteries, what total power could they deliver at once?",
     "answer": 3.575,
     "tol": 0.02,
     "unit": "GW"
    },
    {
     "label": "(c) 48.3 GWh in the first nine months of 2026 was 20% more than the same months of 2025. How much was added in those months of 2025?",
     "answer": 40.25,
     "tol": 0.1,
     "unit": "GWh"
    }
   ],
   "worked": "(a) 200 &times; 10<sup>9</sup> Wh &times; 3,600 J/Wh = 7.2 &times; 10<sup>14</sup> J, so <b>7.2</b>. (b) P = E &divide; t = 14.3 GWh &divide; 4 h = <b>3.575 GW</b>, about three large power plants for 4 hours. (c) 48.3 &divide; 1.20 = <b>40.25 GWh</b> (not 48.3 &times; 0.8 = 38.6)."
  },
  "hides": "The hook gives the minimum lithium that must move; real cells hold more lithium than they cycle, and packs also need iron, phosphate, graphite, copper and aluminum. Mining those materials has its own environmental and community costs. A record in storage capacity (GWh) is not the same as how much energy is actually delivered, which depends on how often the batteries cycle. SEIA is an industry group, and the outlook's falling wholesale prices in Texas and California (42% and 51% since 2021) are an association, not proof that batteries caused the drop.",
  "evidence": "Moderate: an industry market report with an independent analytics firm, read through trade-press coverage, not the report itself. The EIA capacity numbers are federal forecasts.",
  "investigate": "The <a href=\"https://www.eia.gov/electricity/data/browser/\" target=\"_blank\" rel=\"noopener\">EIA Electricity Data Browser</a> shows generation by source for each state. Pick Texas or California and compare solar generation in a summer month of 2021 and 2025. How much did it grow?",
  "related": [
   {
    "href": "index.html#power",
    "label": "Work and power"
   },
   {
    "href": "index.html#capacitor",
    "label": "Capacitors and RC circuits"
   }
  ]
 },
 {
  "id": "eia-record-generation-2026",
  "week": "2026-11-15",
  "date": "2026-11-10",
  "title": "US electricity generation heads for a record in 2026, with solar supplying most of the growth",
  "summary": "The US Energy Information Administration (EIA) expects the country to generate a record amount of electricity in 2026. Utility-scale solar provides most of the increase, and its share keeps rising into 2027 while coal's share falls.",
  "numbers": [
   "Almost 4,390 billion kWh expected in 2026, a record, up 2.7% from 2025 (<a href=\"https://www.eia.gov/pressroom/releases/press594.php\" target=\"_blank\" rel=\"noopener\">EIA Short-Term Energy Outlook release, Nov 10, 2026</a>).",
   "Solar's share of generation: 7% in 2025, 8% in 2026, 10% in 2027 (forecast) (<a href=\"https://www.eia.gov/pressroom/releases/press594.php\" target=\"_blank\" rel=\"noopener\">EIA, Nov 10, 2026</a>).",
   "Wind: 11% in 2025 and 2026, 12% in 2027 (<a href=\"https://www.eia.gov/pressroom/releases/press594.php\" target=\"_blank\" rel=\"noopener\">EIA, Nov 10, 2026</a>).",
   "Coal: 17% in 2025, 15% in 2026 and 2027 (<a href=\"https://www.eia.gov/pressroom/releases/press594.php\" target=\"_blank\" rel=\"noopener\">EIA, Nov 10, 2026</a>).",
   "Natural gas 40% and nuclear 18% of generation in 2026 (<a href=\"https://www.eia.gov/pressroom/releases/press594.php\" target=\"_blank\" rel=\"noopener\">EIA, Nov 10, 2026</a>)."
  ],
  "concept": {
   "title": "Energy is power &times; time",
   "html": "A <b>kilowatt-hour</b> (kWh) is the energy used by 1,000 watts running for one hour: 1 kWh = 1,000 J/s &times; 3,600 s = 3.6 &times; 10<sup>6</sup> J. Power plants are rated in watts (how fast they deliver energy); a year's generation is in kWh (how much energy in total). Divide a year's energy by the 8,760 hours in a year to get the average power the grid delivered."
  },
  "hook": {
   "prompt": "Use EIA's forecast of 4,390 billion kWh for 2026.",
   "parts": [
    {
     "label": "(a) At 8%, how much electricity will solar generate in 2026, in billion kWh?",
     "answer": 351.2,
     "tol": 1,
     "unit": "billion kWh"
    },
    {
     "label": "(b) Convert 4,390 billion kWh to joules. Give the number in front of &times; 10<sup>19</sup> J.",
     "answer": 1.58,
     "tol": 0.01,
     "unit": "× 10¹⁹ J"
    },
    {
     "label": "(c) What average power does that energy over one year (8,760 h) represent, in gigawatts?",
     "answer": 501,
     "tol": 2,
     "unit": "GW"
    }
   ],
   "worked": "(a) 0.08 &times; 4,390 = <b>351.2 billion kWh</b>. (b) 4,390 &times; 10<sup>9</sup> kWh &times; 3.6 &times; 10<sup>6</sup> J/kWh = 1.580 &times; 10<sup>19</sup> J, so <b>1.58</b>. (c) 4.39 &times; 10<sup>12</sup> kWh &divide; 8,760 h = 5.01 &times; 10<sup>8</sup> kW = <b>501 GW</b> on average. Demand swings far above and below that average across a day and a year, so the grid needs more capacity than 501 GW."
  },
  "hides": "These are forecasts, and EIA says the figures are subject to final review. A share of <i>generation</i> is not a share of <i>capacity</i>: a solar farm makes power only in daylight, so it produces less per watt of capacity than a plant that can run all day. A record total also means demand is growing; more generation is not by itself a sign of less pollution.",
  "evidence": "Moderate to strong: an official federal forecast from the main US energy statistics agency, read directly on its press release. It is a projection, not a final count.",
  "investigate": "The <a href=\"https://www.eia.gov/electricity/data/browser/\" target=\"_blank\" rel=\"noopener\">EIA Electricity Data Browser</a> shows generation by source for each state. Look up Colorado: what share came from wind and solar last year?",
  "related": [
   {
    "href": "index.html#power",
    "label": "Work and power"
   },
   {
    "href": "index.html#induction",
    "label": "Electromagnetic induction"
   }
  ]
 },
 {
  "id": "germany-ev-2026",
  "week": "2026-11-08",
  "date": "2026-11-04",
  "title": "Germany's electric car share hits a record 37%",
  "summary": "Germany's federal motor vehicle authority (KBA) released October 2026 registrations. Battery-electric cars outsold gasoline and diesel cars combined for the second month in a row.",
  "numbers": [
   "94,086 battery-electric cars were registered in October 2026, up 79.5% from 52,425 in October 2025 (<a href=\"https://electrek.co/2026/11/04/germany-electric-car-sales-record-37-percent-share/\" target=\"_blank\" rel=\"noopener\">KBA data as reported by Electrek, Nov 4, 2026</a>).",
   "Total new cars: 254,492. Gasoline: 38,516 (15.1%). Diesel: 23,882 (9.4%) (<a href=\"https://electrek.co/2026/11/04/germany-electric-car-sales-record-37-percent-share/\" target=\"_blank\" rel=\"noopener\">KBA data as reported by Electrek, Nov 4, 2026</a>).",
   "Average new-car CO<sub>2</sub> emissions: 79.4 g/km, down 21.1% from a year earlier (<a href=\"https://electrek.co/2026/11/04/germany-electric-car-sales-record-37-percent-share/\" target=\"_blank\" rel=\"noopener\">KBA data as reported by Electrek, Nov 4, 2026</a>).",
   "Context: a new government purchase subsidy of EUR 3,000 for a new battery-electric car (<a href=\"https://electrek.co/2026/11/04/germany-electric-car-sales-record-37-percent-share/\" target=\"_blank\" rel=\"noopener\">KBA data as reported by Electrek, Nov 4, 2026</a>)."
  ],
  "concept": {
   "title": "Where the energy goes",
   "html": "A car turns stored energy (chemical energy in fuel, or electrical energy in a battery) into kinetic energy. Energy is conserved, but not all of it becomes motion: an engine turns most of the fuel's energy into heat, while an electric motor turns most of the battery's energy into motion. Efficiency = useful energy out &divide; energy in. Fewer engines means fewer grams of tailpipe CO<sub>2</sub> per km."
  },
  "hook": {
   "prompt": "(a) Check the 37% share: what percent of October's new cars were battery-electric? (b) Average CO₂ fell 21.1% to 79.4 g/km. What was it a year earlier?",
   "parts": [
    {
     "label": "(a) Battery-electric share of new cars",
     "answer": 37.0,
     "tol": 0.2,
     "unit": "%"
    },
    {
     "label": "(b) Average CO₂ a year earlier",
     "answer": 100.6,
     "tol": 0.3,
     "unit": "g/km"
    }
   ],
   "worked": "(a) 94,086 &divide; 254,492 = 0.3697, about <b>37.0%</b>. (b) A 21.1% drop leaves 78.9%, so a year earlier = 79.4 &divide; 0.789 = <b>100.6 g/km</b>."
  },
  "hides": "Tailpipe CO<sub>2</sub> is not the whole story: an electric car's lifetime emissions depend on how its electricity and battery are made. One record month, partly driven by a new subsidy, is not yet a long-term trend.",
  "evidence": "Strong data, secondhand summary. The numbers are official government registration data, read through a trade-press article; the KBA release itself was not read.",
  "investigate": "The U.S. Department of Energy's <a href=\"https://afdc.energy.gov/data\" target=\"_blank\" rel=\"noopener\">Alternative Fuels Data Center</a> has electric vehicle registrations by state. How does Colorado's share compare with Germany's?",
  "related": [
   {
    "href": "index.html#power",
    "label": "Work and power"
   }
  ]
 }
];
