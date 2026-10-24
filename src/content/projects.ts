import type { Project } from '@/types/content'

/**
 * Portfolio projects — John Tochukwu Emmanuel's Quantum Analytics project files
 * (10 Power BI reports + 4 Excel workbooks, Mar–Apr 2026).
 *
 * Each entry renders a card on the home page AND a full case study at
 * /projects/<slug>. Only figures that appear in the source files are used:
 *
 * - Excel projects carry the real pivot-table numbers (chart, insights, impact).
 * - Power BI projects describe what each dashboard visual shows. Their figures
 *   live in the compressed .pbix data model, so `keyMetric`, `insights`,
 *   `impact` and `chart` are left out until they're copied from Power BI.
 *   Optional fields are simply not rendered when missing.
 *
 * The chart under `caseStudy.chart` is drawn with Recharts: `xKey` names the
 * x-axis field, every `series[].key` must exist in `data`. Add a dashboard
 * screenshot with `thumbnail` (see README → Images) to replace the generated
 * thumbnail on the card.
 */

const client = 'Quantum Analytics'
const role = 'Data Analyst Intern'

export const projects: Project[] = [
  // ── Excel ────────────────────────────────────────────────────────────────
  {
    slug: 'retail-sales-analysis',
    title: 'Retail Sales Analysis',
    category: 'Excel',
    summary:
      'An Excel dashboard over 1,000 retail transactions showing who buys, what they buy and when — by age group, gender, product category and month.',
    year: 2026,
    client,
    role,
    tools: ['Excel', 'Excel Tables', 'Pivot Tables', 'Pivot Charts', 'Slicers'],
    keyMetric: { value: '$456K', label: 'in sales analysed across 1,000 transactions' },
    featured: true,
    links: {},
    caseStudy: {
      problem:
        'A retailer wants to know which customers drive revenue, which product categories they prefer, and how sales move through the year, so it can plan stock and target promotions.',
      dataset: {
        name: 'Retail sales transactions',
        description:
          'One row per transaction: date, customer ID, gender, age, product category (Beauty, Clothing, Electronics), quantity, unit price and total amount.',
        source: 'Retail sales dataset',
        size: '1,000 transactions',
        timeframe: 'Jan 2023 – Jan 2024',
      },
      approach: [
        { title: 'Structure the data', detail: 'Converted the raw sheet into an Excel table so every formula and pivot uses structured references.' },
        {
          title: 'Derive analysis fields',
          detail: 'Banded customers into age groups with IFS (18–29, 30–49, 50+) and extracted month and year from the date with TEXT and YEAR.',
        },
        {
          title: 'Pivot analysis',
          detail: 'Built pivots for age × gender, monthly sales, units by category, category × age group, spend by quantity and price ranges.',
        },
        { title: 'Dashboard', detail: 'Combined the pivot charts on one dashboard sheet with slicers for interactive filtering.' },
      ],
      insights: [
        'Customers aged 30–49 are the largest segment, bringing in $189,690, or 42% of all sales.',
        'Customers aged 50+ are the top electronics buyers ($62,000), ahead of 30–49s ($59,300) and 18–29s ($35,605).',
        'May was the strongest month ($53,150) and September the weakest ($23,620), less than half of May.',
        'Spend is close to even by gender: women $232,840 and men $223,160.',
        'Average transaction value rises from $177 for one item to $707 for four.',
      ],
      impact: [
        { value: '$456,000', label: 'total sales' },
        { value: '$456', label: 'average transaction value' },
        { value: '2,514', label: 'units sold' },
      ],
      chart: {
        type: 'line',
        title: 'Monthly sales (USD)',
        caption: 'Total sales by month across all categories. Source: SeasonalTrend pivot.',
        xKey: 'month',
        valueFormat: 'currency',
        series: [{ key: 'sales', label: 'Sales', tone: 'primary' }],
        data: [
          { month: 'Jan', sales: 36980 },
          { month: 'Feb', sales: 44060 },
          { month: 'Mar', sales: 28990 },
          { month: 'Apr', sales: 33870 },
          { month: 'May', sales: 53150 },
          { month: 'Jun', sales: 36715 },
          { month: 'Jul', sales: 35465 },
          { month: 'Aug', sales: 36960 },
          { month: 'Sep', sales: 23620 },
          { month: 'Oct', sales: 46580 },
          { month: 'Nov', sales: 34920 },
          { month: 'Dec', sales: 44690 },
        ],
      },
    },
  },
  {
    slug: 'supply-chain-analysis',
    title: 'Supply Chain Performance Analysis',
    category: 'Excel',
    summary:
      'An Excel dashboard tracking revenue, units, stock, shipping carriers, transport costs and defect rates across 100 beauty-product SKUs.',
    year: 2026,
    client,
    role,
    tools: ['Excel', 'Excel Tables', 'Pivot Tables', 'Pivot Charts', 'Slicers'],
    keyMetric: { value: '$578K', label: 'revenue analysed across 100 SKUs' },
    featured: true,
    links: {},
    caseStudy: {
      problem:
        'A beauty-products business needs one view of its supply chain: which product lines earn the most, which carriers and transport modes cost the most, and where quality problems show up.',
      dataset: {
        name: 'Supply chain records',
        description:
          'One row per SKU across haircare, skincare and cosmetics: price, units sold, revenue, stock levels, lead times, shipping carrier and cost, supplier, transport mode, manufacturing cost and defect rate.',
        source: 'Supply chain dataset',
        size: '100 SKUs',
      },
      approach: [
        { title: 'Structure the data', detail: 'Loaded the records into an Excel table for structured references.' },
        { title: 'Total cost field', detail: 'Added a calculated column summing shipping, manufacturing and other costs per SKU.' },
        {
          title: 'Pivot analysis',
          detail: 'Pivots for revenue and price by product type, units sold, revenue by carrier, top SKUs by revenue and stock, costs by transport mode and defect rates.',
        },
        { title: 'Dashboard', detail: 'Brought the pivot charts together on one dashboard sheet with slicers.' },
      ],
      insights: [
        'Skincare is the biggest line: $241,628 in revenue (42% of the total) from 20,731 units.',
        'Cosmetics has the highest average price ($57.36) but the lowest revenue ($161,521).',
        'Carrier B handles the most revenue ($250,095, 43%) and also has the highest total shipping cost.',
        'Road transport has the highest average defect rate (2.62) and air the lowest (1.82).',
        'Sea is the cheapest transport mode by total cost ($7,103 against $16,048 for road).',
      ],
      impact: [
        { value: '$577,605', label: 'total revenue' },
        { value: '46,099', label: 'units sold' },
        { value: '3', label: 'carriers compared' },
      ],
      chart: {
        type: 'bar',
        title: 'Revenue by product type (USD)',
        caption: 'Source: ProductType pivot.',
        xKey: 'product',
        valueFormat: 'currency',
        series: [{ key: 'revenue', label: 'Revenue', tone: 'primary' }],
        data: [
          { product: 'Cosmetics', revenue: 161521 },
          { product: 'Haircare', revenue: 174455 },
          { product: 'Skincare', revenue: 241628 },
        ],
      },
    },
  },
  {
    slug: 'car-insurance-claims-analysis',
    title: 'Car Insurance Claims Analysis',
    category: 'Excel',
    summary:
      'An Excel analysis of 37,542 car insurance policies testing which factors (coverage zone, income, education, car make and colour) relate to claim frequency and claim size.',
    year: 2026,
    client,
    role,
    tools: ['Excel', 'Excel Tables', 'Pivot Tables', 'Pivot Charts', 'Slicers'],
    keyMetric: { value: '37,542', label: 'insurance policies analysed' },
    featured: true,
    links: {},
    caseStudy: {
      problem:
        'An insurer wants to know which policyholder and vehicle characteristics are linked to more frequent or larger claims, to inform pricing and risk segmentation.',
      dataset: {
        name: 'Car insurance policies',
        description:
          'One row per policy: birthdate, marital status, gender, education, household income, car use, car make, model, colour and year, coverage zone, claim frequency and claim amount.',
        source: 'Car insurance policies dataset',
        size: '37,542 policies',
      },
      approach: [
        { title: 'Structure the data', detail: 'Converted the policies into an Excel table.' },
        {
          title: 'Derive segments',
          detail: 'Grouped household income into four bands with IFS and flagged households with kids driving with IF.',
        },
        {
          title: 'Pivot analysis',
          detail: 'Pivots for car use by gender, claims by car make, education level, car colour, coverage zone and income group.',
        },
        { title: 'Dashboard', detail: 'Combined the pivot charts on a dashboard sheet with slicers.' },
      ],
      insights: [
        'Average claim size barely changes by coverage zone, from $49,778 (rural) to $50,378 (urban), about 1%.',
        'Income has no meaningful effect: average claim frequency sits between 0.508 and 0.516 for every band.',
        'Indigo cars have the highest average claim frequency (0.553), red cars the lowest (0.509).',
        '80% of policies are for private use (30,060) and 20% commercial (7,482).',
        '29% of policyholders have kids who drive (10,857 policies).',
      ],
      impact: [
        { value: '$50,029', label: 'average claim amount' },
        { value: '0.51', label: 'average claim frequency' },
        { value: '50 / 50', label: 'gender split of policyholders' },
      ],
      chart: {
        type: 'bar',
        title: 'Average claim amount by coverage zone (USD)',
        caption: 'Claim size is almost identical in every zone. Source: CoverageZone pivot.',
        xKey: 'zone',
        valueFormat: 'currency',
        series: [{ key: 'claim', label: 'Average claim', tone: 'primary' }],
        data: [
          { zone: 'Highly Rural', claim: 49998 },
          { zone: 'Rural', claim: 49778 },
          { zone: 'Suburban', claim: 50125 },
          { zone: 'Urban', claim: 50378 },
          { zone: 'Highly Urban', claim: 49861 },
        ],
      },
    },
  },
  {
    slug: 'investment-preference-survey',
    title: 'Investment Preference Survey Analysis',
    category: 'Excel',
    summary:
      'An Excel dashboard analysing a 40-person investment survey: preferred investment avenues by gender, age profile, what drives decisions, and savings goals.',
    year: 2026,
    client,
    role,
    tools: ['Excel', 'Excel Tables', 'Pivot Tables', 'Pivot Charts', 'Slicers'],
    keyMetric: { value: '45%', label: 'of respondents prefer mutual funds' },
    links: {},
    caseStudy: {
      problem:
        'Understand how young working adults choose where to invest: which products they prefer, what influences them and what they are saving for.',
      dataset: {
        name: 'Investment preference survey',
        description:
          'Survey responses covering gender, age, rankings of eight investment avenues, influencing factor, objective, purpose, investment duration, monitoring frequency, expected returns and savings objective.',
        source: 'Investment survey dataset',
        size: '40 respondents',
      },
      approach: [
        { title: 'Structure the data', detail: 'Converted the responses into an Excel table.' },
        { title: 'Age bands', detail: 'Grouped respondents into three age bands (21–25, 26–30, 31–35) with IFS.' },
        {
          title: 'Pivot analysis',
          detail: 'Pivots for preferred avenue by gender, age distribution, influencing factors by age, savings objective by duration and mutual fund expectations.',
        },
        { title: 'Dashboard', detail: 'Pivot charts and slicers on a single dashboard sheet.' },
      ],
      insights: [
        'Mutual funds are the most preferred avenue for both women (8 of 15) and men (10 of 25).',
        'Returns are the main influencing factor for 25 of 40 respondents; risk for 14.',
        'More than half the respondents (21) are aged 26–30.',
        'Retirement is the top savings objective (24 respondents), ahead of health care (13).',
        '60% cite better returns as their reason for choosing mutual funds; 33% cite diversification.',
      ],
      impact: [
        { value: '40', label: 'survey respondents' },
        { value: '63%', label: 'chose returns as the main factor' },
        { value: '60%', label: 'saving mainly for retirement' },
      ],
      chart: {
        type: 'bar',
        title: 'Preferred investment avenue by gender (respondents)',
        caption: 'Source: AvenueByGender pivot.',
        xKey: 'avenue',
        valueFormat: 'number',
        series: [
          { key: 'male', label: 'Male', tone: 'primary' },
          { key: 'female', label: 'Female', tone: 'secondary' },
        ],
        data: [
          { avenue: 'Mutual Fund', male: 10, female: 8 },
          { avenue: 'Equity', male: 7, female: 3 },
          { avenue: 'Fixed Deposits', male: 6, female: 3 },
          { avenue: 'PPF', male: 2, female: 1 },
        ],
      },
    },
  },

  // ── Power BI ─────────────────────────────────────────────────────────────
  {
    slug: 'us-international-air-traffic',
    title: 'U.S. International Air Traffic Analysis',
    category: 'Power BI',
    summary:
      'A Power BI dashboard on U.S. international passenger traffic: the busiest airports, flight frequency over time and the split between scheduled and charter passengers.',
    year: 2026,
    client,
    role,
    tools: ['Power BI'],
    links: {},
    caseStudy: {
      problem:
        'Which airports handle the most international passengers, how flight activity changes over the years and months, and how much traffic is scheduled versus charter.',
      dataset: {
        name: 'International report — passengers',
        description:
          'Monthly records of international passenger traffic by U.S. gateway airport, foreign airport and carrier, with scheduled, charter and total passenger counts.',
        source: 'U.S. international air traffic dataset',
      },
      approach: [
        { title: 'Load and model', detail: 'Loaded the passenger report into Power BI and used the date hierarchy for year and month analysis.' },
        { title: 'Build the visuals', detail: 'Ranked airports with bar charts, tracked flight frequency with a line chart and split traffic by type with a pie chart.' },
        { title: 'Interactivity', detail: 'Added a date slicer so every visual can be filtered to a period.' },
      ],
      visuals: [
        'Top 10 busiest foreign airports by total passengers',
        'Top 10 U.S. gateway airports by total passengers',
        'Flight frequency by year and month',
        'Distribution of passengers: scheduled vs charter',
        'KPI cards for total and charter passengers',
      ],
    },
  },
  {
    slug: 'airplane-crashes-and-fatalities',
    title: 'Airplane Crashes and Fatalities',
    category: 'Power BI',
    summary:
      'A Power BI dashboard on historical air crashes: fatalities by aircraft type, operator, location and time of day, with crash routes on a map.',
    year: 2026,
    client,
    role,
    tools: ['Power BI'],
    links: {},
    caseStudy: {
      problem:
        'Which aircraft types, operators and locations account for the most air-crash fatalities, and at what time of day crashes are most deadly.',
      dataset: {
        name: 'Airplane crashes and fatalities',
        description:
          'One row per crash: date, time, location, operator, route, aircraft type, people aboard, fatalities and ground fatalities.',
        source: 'Airplane crashes and fatalities dataset',
      },
      approach: [
        { title: 'Prepare the data', detail: 'Loaded the crash records and added a time-frame field to group crashes by part of the day.' },
        { title: 'Build the visuals', detail: 'Ranked aircraft types, countries and operators by fatalities and mapped crash routes.' },
        { title: 'Headline KPIs', detail: 'Added cards for total fatalities, people aboard and ground fatalities.' },
      ],
      visuals: [
        'Map of crash routes',
        'Top 10 aircraft types by fatalities',
        'Top 10 countries by fatalities',
        'Top 5 operators by fatalities',
        'Fatalities by time frame (donut)',
        'KPI cards: total fatalities, people aboard, ground fatalities',
      ],
    },
  },
  {
    slug: 'amazon-ecommerce-sales',
    title: 'Amazon E-Commerce Sales',
    category: 'Power BI',
    summary:
      'A Power BI dashboard on 1,465 Amazon products across 9 categories: ratings, review volume, discounts and prices.',
    year: 2026,
    client,
    role,
    tools: ['Power BI'],
    keyMetric: { value: '48%', label: 'average discount across 1,465 products' },
    links: {},
    caseStudy: {
      problem:
        'Which product categories attract the most reviews and the best ratings, and how deep the discounts are across the catalogue.',
      dataset: {
        name: 'Amazon product sales',
        description: 'Product listings with category, actual and discounted price, discount percentage, rating, rating count and reviewer details.',
        source: 'Amazon sales dataset',
        size: '1,465 products · 9 categories',
      },
      approach: [
        { title: 'Load and prepare', detail: 'Loaded the product listings into Power BI.' },
        { title: 'Build the visuals', detail: 'Compared ratings, review counts and discounted prices by product and category.' },
        { title: 'Interactivity', detail: 'Added a product slicer to drill into individual items.' },
      ],
      visuals: [
        'Ratings by product',
        'Rating count by category',
        'Discounted price by category',
        'Rating count by reviewer',
        'Actual price by user',
        'KPI tiles: total products, average discount, number of categories',
      ],
      impact: [
        { value: '1,465', label: 'products' },
        { value: '48%', label: 'average discount' },
        { value: '9', label: 'categories' },
      ],
    },
  },
  {
    slug: 'hotel-booking-analysis',
    title: 'Hotel Booking Analysis',
    category: 'Power BI',
    summary:
      'A Power BI dashboard on hotel reservations: guests by country, special requests, average daily rate, families with children and stays by hotel type.',
    year: 2026,
    client,
    role,
    tools: ['Power BI'],
    links: {},
    caseStudy: {
      problem:
        'Where hotel guests come from, which guests bring families or make special requests, and how stays and daily rates differ between hotel types.',
      dataset: {
        name: 'Hotel bookings',
        description:
          'Reservations with hotel type, arrival month, country, guest counts (adults, children, babies), week and weekend nights, average daily rate (ADR) and special requests.',
        source: 'Hotel booking dataset',
      },
      approach: [
        { title: 'Prepare the data', detail: 'Added calculated fields for total nights, total guests and children plus babies per booking.' },
        { title: 'Build the visuals', detail: 'Ranked countries and customers and compared hotel types.' },
        { title: 'Interactivity', detail: 'Added an arrival-month slicer.' },
      ],
      visuals: [
        'Top 5 countries by number of guests',
        'Special requests by country',
        'Average daily rate (ADR) by customer',
        'Top 10 customers travelling with children and babies',
        'Week-night stays by hotel type (donut)',
        'KPI cards for total ADR and total nights',
      ],
    },
  },
  {
    slug: 'tata-online-retail',
    title: 'TATA Online Retail Sales',
    category: 'Power BI',
    summary:
      'A Power BI dashboard on online retail transactions: revenue by product, country and customer, and the best-selling products by quantity.',
    year: 2026,
    client,
    role,
    tools: ['Power BI'],
    links: {},
    caseStudy: {
      problem: 'Which products, countries and customers generate the most revenue for an online retailer, and which products sell in the highest volumes.',
      dataset: {
        name: 'Online retail transactions',
        description: 'Invoice lines with product description, quantity, unit price, customer ID, country and date.',
        source: 'TATA online retail dataset',
      },
      approach: [
        { title: 'Prepare the data', detail: 'Added a revenue field (quantity × unit price) to every invoice line.' },
        { title: 'Build the visuals', detail: 'Ranked products, countries and customers by revenue and products by quantity.' },
        { title: 'Interactivity', detail: 'Added a date slicer.' },
      ],
      visuals: ['Revenue by product', 'Revenue by country', 'Revenue by customer', 'Quantity sold by product'],
    },
  },
  {
    slug: 'womens-clothing-ecommerce',
    title: "Women's Clothing E-Commerce Reviews",
    category: 'Power BI',
    summary:
      "A Power BI dashboard on women's clothing reviews: recommendations by division and department, ratings by clothing class and positive feedback by age group.",
    year: 2026,
    client,
    role,
    tools: ['Power BI'],
    links: {},
    caseStudy: {
      problem: 'Which clothing divisions, departments and classes customers recommend and rate highly, and which age groups leave the most positive feedback.',
      dataset: {
        name: "Women's clothing e-commerce reviews",
        description:
          'Customer reviews with age, rating, recommended flag, positive feedback count, division, department and class name.',
        source: "Women's clothing e-commerce dataset",
      },
      approach: [
        { title: 'Prepare the data', detail: 'Added age-category and rating-category fields to group reviewers and scores.' },
        { title: 'Build the visuals', detail: 'Compared recommendations, ratings and positive feedback across product groups and ages.' },
        { title: 'Interactivity', detail: 'Added a division slicer.' },
      ],
      visuals: [
        'Recommendations by division (pie)',
        'Positive feedback by age category (pie)',
        'Rating category by clothing class',
        'Recommendations by department',
        'KPI cards for total recommendations and leading class and department',
      ],
    },
  },
  {
    slug: 'health-insurance-coverage',
    title: 'U.S. Health Insurance Coverage',
    category: 'Power BI',
    summary:
      'A Power BI dashboard comparing U.S. states on uninsured-rate change, marketplace coverage, Medicaid expansion and tax credits.',
    year: 2026,
    client,
    role,
    tools: ['Power BI'],
    links: {},
    caseStudy: {
      problem: 'How health insurance coverage changed across U.S. states, and how marketplace enrolment, Medicaid expansion and tax credits differ by state.',
      dataset: {
        name: 'Health insurance coverage by state',
        description:
          'State-level figures: uninsured rate change (2010–2015), health insurance coverage change (2015–2016), marketplace coverage (2016), Medicaid expansion status (2016) and average monthly tax credit (2016).',
        source: 'U.S. health insurance dataset',
        timeframe: '2010 – 2016',
      },
      approach: [
        { title: 'Prepare the data', detail: 'Added a percentage increase/decrease field for coverage change.' },
        { title: 'Build the visuals', detail: 'Compared states on coverage change, marketplace enrolment and Medicaid expansion.' },
        { title: 'Interactivity', detail: 'Added a state slicer and a detail table.' },
      ],
      visuals: [
        'Uninsured rate change by state (2010–2015)',
        'Marketplace health insurance coverage by state (2016)',
        'Medicaid expansion by state (2016)',
        'State table: tax credit, coverage change and % increase/decrease',
      ],
    },
  },
  {
    slug: 'mental-health-disorders',
    title: 'Mental Health Disorders',
    category: 'Power BI',
    summary:
      'A Power BI dashboard on global mental health: prevalence of six disorders, male vs female prevalence, depression cases and suicide rates by year.',
    year: 2026,
    client,
    role,
    tools: ['Power BI'],
    links: {},
    caseStudy: {
      problem: 'How common different mental health disorders are, how prevalence differs between men and women, and how depression relates to suicide rates over time.',
      dataset: {
        name: 'Mental health and depression disorders',
        description:
          'Country-level tables combined in one model: prevalence (%) of anxiety, depression, bipolar, eating, drug-use and alcohol-use disorders; prevalence by sex; population; depression cases; and suicide rates per 100,000.',
        source: 'Mental health disorders dataset',
      },
      approach: [
        { title: 'Model the data', detail: 'Combined four related tables in one Power BI model.' },
        { title: 'Build the visuals', detail: 'Compared disorder prevalence, population, sex differences and depression against suicide rates.' },
        { title: 'Interactivity', detail: 'Added a year slicer.' },
      ],
      visuals: [
        'Prevalence of six disorders (funnel)',
        'Population by country',
        'Prevalence in males vs females (pie)',
        'Depression cases vs suicide rate (donut)',
      ],
    },
  },
  {
    slug: 'global-government-debt',
    title: 'Global Government Debt',
    category: 'Power BI',
    summary: 'A Power BI dashboard comparing central government debt across countries over four eras, from 1950 to 2022.',
    year: 2026,
    client,
    role,
    tools: ['Power BI'],
    links: {},
    caseStudy: {
      problem: 'How central government debt has changed across countries from the post-war era to today.',
      dataset: {
        name: 'Central government debt',
        description: 'Central government debt by country and indicator, grouped into four periods: 1950–1970, 1971–1990, 1991–2010 and 2011–2022.',
        source: 'Global debt dataset',
        timeframe: '1950 – 2022',
      },
      approach: [
        { title: 'Prepare the data', detail: 'Organised the debt figures into four historical periods for comparison.' },
        { title: 'Build the visuals', detail: 'One chart per period plus a country comparison across all four.' },
        { title: 'Interactivity', detail: 'Added a country slicer.' },
      ],
      visuals: [
        'Debt by indicator for each period (1950–1970, 1971–1990, 1991–2010, 2011–2022)',
        'Average debt per country across all four periods',
      ],
    },
  },
  {
    slug: 'supply-chain-ghg-emissions',
    title: 'Supply Chain Greenhouse Gas Emissions',
    category: 'Power BI',
    summary: 'A Power BI dashboard comparing supply chain greenhouse gas emission factors across U.S. industries (2017 NAICS).',
    year: 2026,
    client,
    role,
    tools: ['Power BI'],
    links: {},
    caseStudy: {
      problem: 'Which industries have the highest supply chain emission factors, and how much the margins add to them.',
      dataset: {
        name: 'Supply chain GHG emission factors',
        description:
          'Emission factors per 2017 NAICS industry: supply chain emission factors with and without margins, and the margins themselves, plus summary statistics (average, minimum, median).',
        source: 'Supply chain GHG emission factors dataset',
      },
      approach: [
        { title: 'Model the data', detail: 'Related the emission factors to a summary-statistics table by industry.' },
        { title: 'Build the visuals', detail: 'Compared industries on factors with and without margins and on average, minimum and median values.' },
        { title: 'Interactivity', detail: 'Added an industry slicer and a detail table.' },
      ],
      visuals: [
        'Industry table: factors without margins, margins and factors with margins',
        'Average, minimum and median emission factor by industry (combo chart)',
        'Emission factor without margins by industry',
        'KPI cards for total emission factors',
      ],
    },
  },
]
