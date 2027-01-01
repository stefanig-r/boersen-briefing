// Market Briefing – basics. The daily task only adds glossary terms.
window.MARKET_BRIEFING_BASICS = {
  "updated": "2027-01-01",
  "principles": [
    {"title": "Not investment advice", "text": "The briefing explains what happened and why it may matter. It never tells you what to buy or sell."},
    {"title": "Prices are not live", "text": "Every number has a timestamp and may be out of date. Always check the current price with your bank or broker before deciding anything."},
    {"title": "Explanations are often interpretations", "text": "\"The DAX rose because …\" is usually a trader's view. Markets move for many reasons at once."},
    {"title": "Think long term", "text": "Daily swings are normal. For long-term investors, costs, diversification and staying invested matter more than individual headlines."},
    {"title": "Check the sources", "text": "Every number and every story is linked. For important decisions, read the original source."}
  ],
  "investing": {
    "principles": [
      {
        "title": "Emergency fund first",
        "text": "Keep roughly 3–6 months of expenses in a savings account before investing. Money you may need soon does not belong in stocks."
      },
      {
        "title": "Diversify",
        "text": "Spread money across many companies, sectors and countries. A single company can fail; a whole world index is far less likely to."
      },
      {
        "title": "Costs compound too",
        "text": "Fees and ongoing charges (TER) reduce returns every year. Low-cost index funds keep more of the return for you."
      },
      {
        "title": "Time in the market",
        "text": "Short-term moves are hard to predict. Regular investing over many years (e.g. a monthly savings plan) smooths out timing."
      },
      {
        "title": "Only risk what you can afford to lose",
        "text": "Especially for single stocks and small caps: size positions so a total loss would hurt but not change your life."
      },
      {
        "title": "Know why you own it",
        "text": "Write down in one or two sentences why you bought something and what would make you sell. It protects against panic and hype."
      }
    ],
    "etfVsStocks": {
      "intro": "A common approach among long-term private investors is a \"core and satellite\" set-up. This is a description of a widely used structure, not a recommendation for your situation.",
      "rows": [
        {
          "aspect": "Diversification",
          "etf": "Hundreds or thousands of companies in one product",
          "stock": "One company – its fate decides your result"
        },
        {
          "aspect": "Effort",
          "etf": "Low – the index does the selection",
          "stock": "High – you need to follow results, news and valuation"
        },
        {
          "aspect": "Risk of total loss",
          "etf": "Very low for broad indices",
          "stock": "Real, especially for small and unprofitable companies"
        },
        {
          "aspect": "Upside",
          "etf": "Market return, minus low costs",
          "stock": "Can beat the market – or lag it badly"
        },
        {
          "aspect": "Costs",
          "etf": "Ongoing fee (TER), often around 0.1–0.3% a year for broad ETFs",
          "stock": "No ongoing fee, but trading costs per purchase"
        }
      ],
      "coreSatellite": [
        "Core: one or a few broad, low-cost ETFs (e.g. world or all-world indices) – often the large majority of the portfolio",
        "Satellites: single stocks, themes or small caps – a small share you research yourself and could afford to lose",
        "Rebalance occasionally so the satellites do not quietly become the core"
      ]
    },
    "taxDE": {
      "intro": "Key facts for private investors resident in Germany. Simplified overview – for your own situation, ask a tax adviser.",
      "items": [
        {
          "title": "Capital gains tax (Abgeltungsteuer)",
          "text": "25% on interest, dividends and realised gains, plus 5.5% solidarity surcharge on that tax – 26.375% in total, up to about 28% with church tax. German banks deduct it automatically."
        },
        {
          "title": "Tax-free allowance (Sparerpauschbetrag)",
          "text": "€1,000 per year for singles, €2,000 for married couples. Give your bank an exemption order (Freistellungsauftrag) so it does not deduct tax up to that amount; split it if you have several banks."
        },
        {
          "title": "Partial exemption for equity ETFs (Teilfreistellung)",
          "text": "For equity funds, 30% of income and gains is tax-free (15% for mixed funds). It is applied automatically by German banks."
        },
        {
          "title": "Advance lump-sum tax (Vorabpauschale)",
          "text": "Accumulating ETFs pay out nothing, so a minimum amount is taxed each January based on the Bundesbank base rate. It is capped at the fund's actual gain and credited against the tax when you sell. Keep some cash in the clearing account so the bank can collect it."
        },
        {
          "title": "Losses",
          "text": "Losses from selling shares can only be offset against gains from shares; other losses go into a general loss pot. Banks track this automatically."
        }
      ],
      "source": {
        "label": "biallo.de: Vorabpauschale explained (updated Jan 2026)",
        "url": "https://www.biallo.de/aktienfonds/ratgeber/vorabpauschale/",
        "lang": "DE"
      }
    },
    "checklist": [
      {
        "q": "Do I understand the business?",
        "d": "Can you explain in two sentences how the company makes money?"
      },
      {
        "q": "Is it growing?",
        "d": "Revenue trend over several years, not just one quarter."
      },
      {
        "q": "Does it make money?",
        "d": "Profit and free cash flow – or, if not yet, how long its cash lasts."
      },
      {
        "q": "How much debt?",
        "d": "High debt plus rising interest rates is a dangerous mix."
      },
      {
        "q": "What is the price?",
        "d": "Compare valuation (e.g. P/E, price-to-sales) with peers and its own history."
      },
      {
        "q": "What could go wrong?",
        "d": "Competition, regulation, dependence on one customer or product."
      },
      {
        "q": "Who runs it?",
        "d": "Management track record, insider buying or selling."
      },
      {
        "q": "How big should the position be?",
        "d": "Decide in advance; small for single stocks, smaller still for small caps."
      },
      {
        "q": "Why now, and when would I sell?",
        "d": "Write down your reason and exit conditions before you buy."
      }
    ],
    "smallCaps": {
      "intro": "Small caps (smaller companies, typically below about €2bn market value) and micro caps (much smaller) can grow faster – but most do not, and many fail. How to look at them critically:",
      "green": [
        "Growing revenue over several years, not one lucky quarter",
        "A clear, understandable product with paying customers",
        "Enough cash or profits to fund growth without constant new shares",
        "Management owns shares and has a track record",
        "Regular trading on a regulated exchange with published reports"
      ],
      "red": [
        "Hype on social media, \"next 10x\" promises, unsolicited tips",
        "Very low trading volume or wide bid-ask spreads",
        "Frequent capital increases that dilute existing shareholders",
        "No revenue, only a story – or revenue from one customer",
        "Listed only on unregulated venues, irregular or missing reports",
        "Sudden price spikes without news (possible pump-and-dump)"
      ],
      "sizing": "Many experienced private investors keep any single small cap to a small single-digit share of their portfolio and the whole small-cap bucket limited. Assume any one of them could go to zero."
    }
  },
  "glossary": [
    {"term":"Risk premium","def":"The extra return or price investors demand for taking on uncertainty, such as a war-risk premium in oil or a higher yield on riskier bonds.","added":"2027-01-01"},
    {"term":"Year-to-date (YTD)","def":"The change in a price or index from the first trading day of the calendar year up to a given date.","added":"2027-01-01"},
    {"term":"Book-to-bill ratio","def":"New orders received divided by revenue over the same period. A value above 1 means the order book is growing.","added":"2026-12-31"},
    {"term":"Performance index","def":"An index, such as the DAX, that assumes dividends are reinvested, so it reflects total return rather than price changes only.","added":"2026-12-31"},
    {"term":"Death cross","def":"A chart pattern in which a short-term moving average (often 50-day) falls below a long-term one (often 200-day). It is based on past prices only and is not a reliable forecast.","added":"2026-12-30"},
    {"term":"Window dressing","def":"Fund managers buying recent winners or selling losers shortly before a reporting date, often year-end, so their holdings look better in reports.","added":"2026-12-29"},
    {"term":"Closing auction","def":"A short call phase at the end of the trading day in which orders are collected and matched at a single price, which sets the official closing level.","added":"2026-12-29"},
    {"term":"Currency intervention","def":"When a central bank or government buys or sells its own currency in the market to slow a sharp exchange-rate move.","added":"2026-12-28"},
    {"term":"Put up or shut up (PUSU) deadline","def":"A UK takeover rule: a possible bidder must make a firm offer or announce it will not bid by a set date, which the Takeover Panel can extend.","added":"2026-12-25"},
    {"term":"Santa Claus rally","def":"The tendency of stocks to rise in the last few trading days of December and the first days of January. It is a pattern in history, not a reliable rule.","added":"2026-12-25"},
    {"term":"Takeover premium","def":"The extra amount a bidder offers above the target company's recent share price to win shareholders over, usually shown as a percentage.","added":"2026-12-24"},
    {"term":"Concentration risk","def":"The risk that a large part of an investment depends on a few companies, sectors or themes, so one setback in that area moves the whole portfolio or index.","added":"2026-12-23"},
    {"term":"Negative outlook (credit rating)","def":"A rating agency\u2019s signal that a company\u2019s credit rating is more likely to be lowered than raised over the coming months to years.","added":"2026-12-23"},
    {"term":"Trading volume","def":"The number of shares traded in a given period. Low volume, as before holidays, can make prices move more sharply on small orders.","added":"2026-12-22"},
    {"term":"Firm offer (takeover)","def":"A binding announcement that a buyer will make a takeover bid, as opposed to preliminary talks. In the UK, a bidder usually has a fixed deadline to decide whether to make one.","added":"2026-12-22"},
    {"term":"Bidding war","def":"A contest in which several buyers keep raising their offers for the same company. The target's shareholders may gain, but the winning buyer can end up overpaying.","added":"2026-12-21"},
    {"term":"Consumer confidence","def":"A survey-based measure of how optimistic households are about their finances and the economy. Low readings can signal that people may cut back on spending.","added":"2026-12-21"},
    {"term":"Priced in","def":"Expected news is \"priced in\" when investors have already bought or sold because of it, so the share price may barely move when it actually happens.","added":"2026-12-18"},
    {"term":"Private equity","def":"Investment firms that buy companies, often with borrowed money, usually to improve them and sell them later. They sometimes make takeover offers for listed companies.","added":"2026-12-18"},
    {"term":"Yield curve","def":"A line showing the interest rates on government bonds of different lengths, for example 2 and 10 years. Its shape is watched as a hint of what investors expect from growth and interest rates.","added":"2026-12-17"},
    {"term":"Staff projections","def":"The central bank's own forecasts for inflation and growth, published several times a year. Markets read them for clues about future interest-rate decisions.","added":"2026-12-17"},
    {"term": "ZEW index", "def": "A monthly survey of financial analysts and investors about the German economy; the best-known figure is their six-month outlook. A higher number means more optimism, and the market often compares it with the expected value.", "added": "2026-12-16"},
    {"term": "200-day moving average", "def": "The average closing price of an index or share over the last 200 trading days, shown as a line on a chart. Traders watch it as a rough marker between a longer-term uptrend and downtrend.", "added": "2026-12-16"},
    {"term": "Receivables", "def": "Money that customers or partners owe a company for goods, services or licences already delivered. If they cannot pay, the company may have to write part of it off.", "added": "2026-12-15"},
    {"term": "Quarterly expiry (witching day)", "def": "The day, four times a year, when futures and options on indices and single shares expire together. Trading can be busier and prices more jumpy than usual.", "added": "2026-12-14"},
    {"term": "Deposit rate", "def": "The interest rate the ECB pays banks for leaving spare money with it overnight. It is the main rate the ECB moves to steer borrowing costs in the euro area.", "added": "2026-12-14"},
    {"term": "Risk-off", "def": "A market mood in which investors sell shares and other riskier assets and move toward safer ones, such as government bonds or cash. The opposite is called risk-on.", "added": "2026-12-11"},
    {"term": "Sidecar (trading pause)", "def": "A short pause on automated program trading that some exchanges, such as Korea's, trigger when an index moves sharply. It slows selling without closing the whole market.", "added": "2026-12-11"},
    {"term": "Neutral rate", "def": "The interest rate that neither stimulates nor slows the economy. It cannot be observed directly, so central banks and economists only estimate it.", "added": "2026-12-10"},
    {"term": "Solvency II ratio", "def": "A measure of how much capital an EU insurer holds compared with the capital regulators require. A higher ratio means a larger safety cushion.", "added": "2026-12-10"},
    {"term":"Dot plot","def":"A Fed chart in which each policymaker marks where they expect the key interest rate to be in future years. The dots are individual opinions, not commitments.","added":"2026-12-09"},
    {"term":"Industrial production","def":"A monthly measure of how much factories, mines and utilities in a country produce. A sharp fall can signal weaker economic activity.","added":"2026-12-09"},
    {"term":"Adjusted EBIT","def":"Operating profit before interest and tax, with one-off items such as restructuring costs or sale-related charges removed. It shows the underlying business more clearly but depends on what the company chooses to exclude.","added":"2026-12-08"},
    {"term":"Material weakness","def":"A serious gap in a company's internal controls over financial reporting, meaning a significant error could go unnoticed. Companies must disclose it, and it can reduce investor trust.","added":"2026-12-07"},
    {"term":"Annualized revenue (run rate)","def":"A recent period's sales, such as one month, multiplied up to a full year. It shows momentum quickly but is not audited revenue.","added":"2026-12-07"},
    {"term":"Jobless claims","def":"The weekly count of Americans filing for unemployment benefits for the first time. It is a quick, if noisy, signal of how the US labour market is doing.","added":"2026-12-04"},
    {"term":"Index review","def":"A scheduled check in which an index provider decides which companies enter or leave an index. Funds that track the index then have to adjust their holdings.","added":"2026-12-04"},
    {"term":"Sector rotation","def":"Investors moving money from one part of the market to another, for example from technology into defensive shares. The overall index can stay flat while sectors diverge.","added":"2026-12-03"},
    {"term":"cRPO (current remaining performance obligation)","def":"Contracted revenue a software company expects to recognise over the next 12 months. Investors watch its growth rate as a sign of future sales.","added":"2026-12-03"},
    {"term":"Real yield","def":"A bond's interest rate after subtracting inflation. A negative real yield means the interest does not fully cover rising prices.","added":"2026-12-02"},
    {"term":"Short covering","def":"Buying back contracts or shares that were previously sold short, often when prices start rising. It can add to a price move.","added":"2026-12-02"},
    {"term":"Stagflation","def":"A situation in which economic growth is weak while prices keep rising quickly, which leaves central banks with hard trade-offs.","added":"2026-12-01"},
    {"term":"Flash estimate","def":"An early, preliminary figure (for example for inflation) published before the full data are available; it can be revised later.","added":"2026-12-01"},
    {"term":"Operating margin","def":"The share of sales a company keeps as operating profit, before interest and taxes. It shows how profitable the core business is.","added":"2026-11-30"},
    {"term":"Month-to-date (MTD)","def":"The change in a price or index from the start of the current month up to a given day. It is a snapshot and can change quickly before the month ends.","added":"2026-11-30"},
    {"term":"Price target","def":"The share price an analyst or bank expects a stock could reach, usually within 12 months. It is an opinion that is revised often and is not a guarantee.","added":"2026-11-27"},
    {"term":"Directors' dealings","def":"Purchases or sales of a company's shares by its own board members or senior managers, which must be reported publicly. They can be of interest, but personal reasons often play a role.","added":"2026-11-27"},
    {"term":"Credit rating","def":"An agency's opinion of how likely a company or government is to repay its debt, shown as letter grades such as AAA or AA. A \"CreditWatch\" label means a change in rating is possible.","added":"2026-11-26"},
    {"term":"Capital Markets Day","def":"An event where a company presents its strategy and medium-term financial targets to investors and analysts.","added":"2026-11-26"},
    {"term":"PCE price index","def":"A US inflation measure that tracks price changes in what households spend money on. It is the gauge the Federal Reserve prefers for its inflation target.","added":"2026-11-25"},
    {"term":"Tariff","def":"A tax a government places on imported goods. Tariffs can make imports more expensive and are often a source of uncertainty for companies that trade internationally.","added":"2026-11-25"},
    {"term": "VIX", "def": "An index showing how much movement investors expect in the US S&P 500 over the next 30 days, derived from option prices. Higher readings mean more expected turbulence.", "added": "2026-11-24"},
    {"term": "Exchange ratio", "def": "In a share-based takeover, the number of acquirer shares each target share is converted into. The deal's final value moves with the acquirer's share price.", "added": "2026-11-24"},
    {"term": "Drawdown", "def": "The fall of an investment or index from a previous peak to a later low, usually shown as a percentage. A drawdown of 10% or more in an index is commonly called a correction.", "added": "2026-11-23"},
    {"term": "Flash PMI", "def": "An early estimate of a purchasing managers' survey on business activity, published shortly before the final figure. Readings above 50 usually signal growth and below 50 contraction.", "added": "2026-11-23"},
    {"term":"Opening auction","def":"A call auction at the start of trading that collects orders and sets a single opening price. New listings often open this way.","added":"2026-11-20"},
    {"term":"Short selling","def":"Selling borrowed shares in the hope of buying them back cheaper, a bet that the price will fall. Short sellers sometimes publish research to support their position, which is one party's view.","added":"2026-11-20"},
    {"term":"Hawkish","def":"Describes a central banker or statement leaning towards higher interest rates to fight inflation. The opposite is called dovish.","added":"2026-11-19"},
    {"term":"Cornerstone investor","def":"A large investor that commits to buy a big block of shares in an IPO before it happens, signalling demand to other buyers.","added":"2026-11-19"},
    {"term":"FOMC minutes","def":"A written summary of a US Federal Reserve rate-setting meeting, published about three weeks afterwards. Markets read it for hints about future interest-rate decisions.","added":"2026-11-18"},
    {"term":"Share buyback","def":"When a company buys its own shares from the market, reducing the number outstanding. It is one way of returning cash to shareholders besides dividends.","added":"2026-11-18"},
    {"term":"Earnings per share (EPS)","def":"A company's profit divided by its number of shares. Reported figures are usually compared with analysts' forecasts.","added":"2026-11-17"},
    {"term":"Futures","def":"Contracts to buy or sell an asset at a set price on a future date. Index futures trade almost around the clock and give an early hint of where markets may open.","added":"2026-11-17"},
    {"term":"Implied move","def":"The size of price swing that options prices suggest the market expects around an event such as results. It indicates expected size, not direction.","added":"2026-11-16"},
    {"term":"Export controls","def":"Government limits on selling certain goods, such as advanced chips, to specific countries. They can change a company's addressable market.","added":"2026-11-16"},
    {"term":"Key-person risk","def":"The risk that a company depends heavily on one person, such as a CEO or founder, so that their departure could hurt its results or share price.","added":"2026-11-13"},
    {"term":"Partial takeover offer","def":"An offer to buy only part of a company's shares rather than all of them, often by an existing large shareholder. If more shares are tendered than the bidder wants, acceptances may be scaled back.","added":"2026-11-13"},
    {"term":"Write-down","def":"A reduction in the recorded value of an asset or investment because it is now thought to be worth less. It lowers reported profit without cash leaving the company.","added":"2026-11-11"},
    {"term":"Segment result","def":"The operating profit a company reports for its business segments before certain items. Companies such as Infineon use it as a key profitability measure.","added":"2026-11-11"},
    {"term":"Consensus estimate","def":"The average forecast of the analysts or economists covering a company or data release. Markets often react to the gap between the actual figure and the consensus.","added":"2026-11-10"},
    {"term":"Upgrade","def":"When an analyst raises a rating or price target for a company. Like a downgrade, it is an opinion and can move a share price in the short term.","added":"2026-11-10"},
    {"term":"CPI (consumer price index)","def":"A measure of how much the prices of a typical basket of consumer goods and services have changed over time. It is the most widely quoted inflation figure.","added":"2026-11-09"},
    {"term":"Downgrade","def":"When an analyst or rating agency lowers its rating or price target for a company. It is an opinion, not a fact, but it can move a share price in the short term.","added":"2026-11-09"},
    {"term":"Circuit breaker","def":"A rule that automatically pauses trading on an exchange when prices fall by a set amount in a short time. It gives investors time to calm down and the market time to absorb the news.","added":"2026-11-06"},
    {"term":"Moratorium","def":"A temporary legal stop on an activity, such as building new data centres. Proposals for one can hit the shares of companies that depend on that activity.","added":"2026-11-06"},
    {"term":"Core inflation","def":"The rise in consumer prices excluding volatile items such as energy and food. It is used to judge whether price pressure is broad or temporary.","added":"2026-11-05"},
    {"term":"HICP","def":"The Harmonised Index of Consumer Prices, the inflation measure Eurostat and the ECB use to compare prices across euro-area countries.","added":"2026-11-05"},
    {"term": "Market breadth", "def": "How many stocks take part in a market move. If an index rises while most of its stocks fall, breadth is called narrow.", "added": "2026-11-04"},
    {"term": "Midterm elections", "def": "US elections held halfway through a president's four-year term, in which all House seats and about a third of Senate seats are decided. The result can change how easily the president passes laws.", "added": "2026-11-04"},
    {"term": "Gross margin", "def": "The share of revenue left after the direct costs of making a product, shown as a percentage. A falling gross margin means each sale leaves less money to cover other costs and profit.", "added": "2026-11-03"},
    {"term": "Market correction", "def": "A fall of roughly 10% or more from a recent high in an index or share price. It is a label for the size of the decline and says nothing about what happens next.", "added": "2026-11-02"},
    {"term": "Nonfarm payrolls", "def": "The monthly US report on how many jobs were added outside agriculture. Markets watch it closely because it influences expectations for Fed interest rates.", "added": "2026-11-02"},
    {"term": "Safe-haven asset", "def": "An asset such as government bonds or gold that investors tend to buy in uncertain times because it has often held its value better than shares.", "added": "2026-10-30"},
    {"term": "After-hours trading", "def": "Trading in shares after the regular exchange session has closed. Prices can move sharply on company results, but fewer people trade, so quotes are less reliable.", "added": "2026-10-30"},
    {"term": "Capex (capital expenditure)", "def": "Money a company spends on long-lasting assets such as data centres, factories or machines. High capex can support future growth but reduces cash in the short term.", "added": "2026-10-29"},
    {"term": "Free cash flow", "def": "The cash left over after a company pays its operating costs and its investments. It shows how much money is really available for dividends, debt repayment or buybacks.", "added": "2026-10-29"},
    {"term": "Profit warning", "def": "An announcement by a company that its profit will probably be lower than it previously forecast.", "added": "2026-10-28"},
    {"term": "Capital increase", "def": "A company issues new shares to raise money, which usually means existing shareholders own a slightly smaller share of the company.", "added": "2026-10-28"},
    {"term": "Policy rate", "def": "The interest rate at which banks borrow from the central bank. It influences loan and savings rates and therefore stock markets.", "added": "2026-10-27"},
    {"term": "Index", "def": "A basket of selected stocks whose value tracks the performance of a market – e.g. the DAX with Germany's 40 largest companies."},
    {"term": "DAX", "def": "Germany's best-known stock index, made up of the 40 largest listed companies."},
    {"term": "Xetra", "def": "Deutsche Börse's electronic trading platform, where most German equity trading takes place (core hours 09:00–17:30 CET)."},
    {"term": "Pre-market", "def": "Trading or price indications before the official open. They give a first impression of how the day may start."},
    {"term": "ETF", "def": "Exchange-traded fund that tracks an index as closely as possible. Usually low-cost and broadly diversified."},
    {"term": "MSCI World", "def": "Index of around 1,500 large companies from developed markets. US companies make up the largest share."},
    {"term": "Quarterly results", "def": "Financial figures that listed companies publish every three months. The outlook often matters more than the numbers themselves."},
    {"term": "Guidance / outlook", "def": "What a company expects for the coming months. A guidance cut often leads to sharp share price falls."},
    {"term": "P/E ratio", "def": "Share price divided by earnings per share. Roughly shows how many years of profit you pay for a share."},
    {"term": "Dividend", "def": "The share of profits a company pays out to shareholders. Dividend yield relates it to the share price."},
    {"term": "Bond yield", "def": "The annual return on a bond relative to its price. Rising yields make bonds more attractive compared with stocks."},
    {"term": "Basis point", "def": "One hundredth of a percentage point (0.01%). Rate changes are often quoted in basis points."},
    {"term": "Volatility", "def": "A measure of how strongly a price fluctuates. High volatility means bigger swings up and down."},
    {"term": "Market capitalisation", "def": "A company's stock market value: share price times number of shares."},
    {"term": "Brent", "def": "The main benchmark for crude oil in Europe. Its price affects energy costs and inflation."},
    {"term": "IPO", "def": "Initial public offering – the first time a company sells its shares on a stock exchange."},
    {"term": "Spread", "def": "The difference between the bid and ask price. It is often wider outside core trading hours."}
  ]
};
