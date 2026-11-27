// This file makes the page interactive.
// "localStorage" is a small storage space in your browser.
// We use it to save tasks so they are still there after you close and reopen the page.

const STORAGE_KEY = 'businessAssistantTasks';
const LANGUAGE_STORAGE_KEY = 'businessAssistantLanguage';

const SW_TRANSLATIONS = {
  'Business Assistant': 'Msaidizi wa Biashara',
  'DukaSmart': 'DukaSmart',
  'Install DukaSmart': 'Sakinisha DukaSmart',
  'Install on your phone:': 'Sakinisha kwenye simu yako:',
  'On Android, open the browser menu and choose “Install app” or “Add to Home screen”. On iPhone, open this page in Safari, tap Share, then choose “Add to Home Screen”.': 'Kwenye Android, fungua menyu ya kivinjari kisha uchague “Install app” au “Add to Home screen”. Kwenye iPhone, fungua ukurasa huu kwenye Safari, gusa Share, kisha uchague “Add to Home Screen”.',
  'If those options are missing, open DukaSmart from an HTTPS web address. Opening the HTML file directly does not support PWA installation.': 'Ikiwa chaguo hizo hazipo, fungua DukaSmart kupitia anwani ya wavuti ya HTTPS. Kufungua faili la HTML moja kwa moja hakuwezeshi kusakinisha PWA.',
  'Simple tools for your shop, saved on this device.': 'Zana rahisi za duka lako, zilizohifadhiwa kwenye kifaa hiki.',
  'Main navigation': 'Urambazaji mkuu',
  'Toggle navigation': 'Fungua au funga menyu ya urambazaji',
  'Menu': 'Menyu',
  'Home': 'Mwanzo',
  'Dashboard': 'Muhtasari',
  'Tasks': 'Kazi',
  'Inventory': 'Bidhaa na stoku',
  'Sales': 'Mauzo',
  'Profit': 'Faida',
  'Cashbook': 'Kitabu cha fedha',
  'Contacts': 'Anwani',
  'Notes': 'Maelezo',
  'Drafts': 'Rasimu',
  'Money': 'Fedha',
  'AI Help': 'Msaada wa AI',
  'Today at a glance. Your information is saved in this browser on this device.': 'Muhtasari wa leo. Taarifa zako zimehifadhiwa kwenye kivinjari hiki na kifaa hiki.',
  'Today’s sales': 'Mauzo ya leo',
  'Cashbook balance': 'Salio la kitabu cha fedha',
  'Estimated profit today': 'Faida inayokadiriwa leo',
  'Products low in stock': 'Bidhaa zenye stoku ndogo',
  'No products are low in stock.': 'Hakuna bidhaa zenye stoku ndogo.',
  'Unknown product costs mean today’s profit is incomplete.': 'Gharama zisizojulikana za bidhaa zinafanya faida ya leo isiwe kamili.',
  'Download Backup': 'Pakua nakala rudufu',
  'This saves a copy of your shop data as a file. Keep it somewhere safe.': 'Hii huhifadhi nakala ya data ya duka lako kama faili. Ihifadhi mahali salama.',
  'Use this to save a copy of your app data or bring it back later. Your data is stored in this browser on this device.': 'Tumia sehemu hii kuhifadhi nakala ya data ya programu au kuirejesha baadaye. Data yako huhifadhiwa kwenye kivinjari hiki na kifaa hiki.',
  'Add products you keep in stock. You can search, edit, delete, and set a low-stock alert level. Selling price and cost price are kept separate. Your inventory is saved in this browser on this device.': 'Ongeza bidhaa unazoweka stoku. Unaweza kutafuta, kuhariri, kufuta na kuweka kiwango cha arifa ya stoku ndogo. Bei ya kuuza na bei ya gharama huhifadhiwa kando. Stoku yako huhifadhiwa kwenye kivinjari hiki na kifaa hiki.',
  'Record fully paid sales to keep a history and update your inventory. Sales and inventory are saved in this browser on this device.': 'Rekodi mauzo yaliyolipwa kikamilifu ili kuhifadhi historia na kusasisha stoku yako. Mauzo na stoku huhifadhiwa kwenye kivinjari hiki na kifaa hiki.',
  'Estimated profit = sales revenue − product cost − shop expenses. Cashbook balance is separate from profit.': 'Faida inayokadiriwa = mapato ya mauzo − gharama ya bidhaa − gharama za duka. Salio la kitabu cha fedha ni tofauti na faida.',
  'Each sale saves its selling and cost prices, so later price changes do not change past profit.': 'Kila mauzo huhifadhi bei ya kuuza na gharama yake, hivyo mabadiliko ya bei baadaye hayabadili faida ya zamani.',
  'Sales are added as money received automatically. Add shop expenses here. Do not enter a sale again as a manual cashbook entry.': 'Mauzo huongezwa kiotomatiki kama fedha zilizopokelewa. Ongeza gharama za duka hapa. Usiweke mauzo tena kama ingizo la kitabu cha fedha.',
  'Your cashbook balance is money on hand. It is not the same as profit.': 'Salio la kitabu cha fedha ni fedha ulizonazo. Si sawa na faida.',
  'e.g. Rent, Transport, Electricity': 'mf. Pango, Usafiri, Umeme',
  'Amount paid (TZS)': 'Kiasi kilicholipwa (TZS)',
  'Only fully paid sales can be recorded.': 'Mauzo yaliyolipwa kikamilifu pekee yanaweza kurekodiwa.',
  'Please enter a valid product name, whole-number quantity and non-negative prices.': 'Tafadhali weka jina sahihi la bidhaa, kiasi kizima na bei zisizo hasi.',
  'Enter a whole-number quantity and a price of zero or more.': 'Weka kiasi kizima na bei isiyopungua sifuri.',
  'Only fully paid sales can be recorded. Enter the full sale total as paid.': 'Mauzo yaliyolipwa kikamilifu pekee yanaweza kurekodiwa. Weka jumla yote ya mauzo kama imelipwa.',
  'Please enter a valid date, category, description, amount greater than zero, and payment method.': 'Tafadhali weka tarehe, aina, maelezo, kiasi kinachozidi sifuri na njia sahihi ya malipo.',
  'Enter a valid opening balance.': 'Weka salio la mwanzo lililo sahihi.',
  'Estimated profit': 'Faida inayokadiriwa',
  'Estimated profit is incomplete because one or more old sales have no saved product cost.': 'Faida inayokadiriwa haijakamilika kwa sababu baadhi ya mauzo ya zamani hayana gharama ya bidhaa iliyohifadhiwa.',
  'Welcome to your Business Assistant. Use the menu to open a section.': 'Karibu kwenye Msaidizi wako wa Biashara. Tumia menyu kufungua sehemu.',
  'Tasks:': 'Kazi:',
  'add tasks and mark them complete.': 'ongeza kazi na uziweke alama kuwa zimekamilika.',
  'Inventory:': 'Bidhaa na stoku:',
  'add products, track stock, set cost and selling prices, and see low-stock warnings.': 'ongeza bidhaa, fuatilia stoku, weka bei ya gharama na ya kuuza, na upokee arifa stoku inapopungua.',
  'Sales:': 'Mauzo:',
  'record sales, reduce stock, and see a stock-change history.': 'rekodi mauzo, punguza stoku, na uone historia ya mabadiliko ya stoku.',
  'Profit Tracker:': 'Kikokotoo cha faida:',
  'see sales, refunds, product costs, shop expenses, and net profit.': 'angalia mauzo, marejesho, gharama za bidhaa, gharama za duka na faida halisi.',
  'Cashbook:': 'Kitabu cha fedha:',
  'track money received and spent, including sales.': 'fuatilia fedha zinazoingia na zinazotumika, pamoja na mauzo.',
  'Contacts:': 'Anwani:',
  'Notes:': 'Maelezo:',
  'Drafts:': 'Rasimu:',
  'Money:': 'Fedha:',
  'AI Help:': 'Msaada wa AI:',
  'will be added later.': 'itaongezwa baadaye.',
  'will be added later (no real AI yet).': 'itaongezwa baadaye (AI halisi bado haijaunganishwa).',
  'Backup and restore': 'Hifadhi na urejeshe',
  'Use this to save a copy of your app data or bring it back later. Your data is stored in this browser on this computer.': 'Tumia sehemu hii kuhifadhi nakala ya data ya programu au kuirejesha baadaye. Data yako huhifadhiwa kwenye kivinjari hiki na kompyuta hii.',
  'Download a backup': 'Pakua nakala rudufu',
  'This creates a backup file with your saved business data, including Tasks, Inventory, stock purchases, Sales, and Cashbook entries.': 'Hii huunda faili ya nakala rudufu yenye data ya biashara iliyohifadhiwa, ikiwemo Kazi, Bidhaa na stoku, ununuzi wa stoku, Mauzo na maingizo ya Kitabu cha fedha.',
  'Download backup': 'Pakua nakala rudufu',
  'Restore from a backup': 'Rejesha kutoka nakala rudufu',
  'Choose a backup file you downloaded earlier.': 'Chagua faili ya nakala rudufu uliyopakua awali.',
  'Restoring will replace': 'Kurejesha kutabadilisha',
  'the saved business data in this browser with the data from that file.': 'data ya biashara iliyohifadhiwa kwenye kivinjari hiki kwa data iliyo kwenye faili hilo.',
  'Choose backup file': 'Chagua faili la nakala rudufu',
  'Restore backup': 'Rejesha nakala rudufu',
  'Add a task below. You can mark tasks as complete, and your tasks will be saved in this browser.': 'Ongeza kazi hapa chini. Unaweza kuweka alama kuwa kazi zimekamilika, na kazi zako zitahifadhiwa kwenye kivinjari hiki.',
  'New task': 'Kazi mpya',
  'Type a task...': 'Andika kazi...',
  'Add task': 'Ongeza kazi',
  'No tasks yet. Add your first task above.': 'Bado hakuna kazi. Ongeza kazi yako ya kwanza hapo juu.',
  'Add products you keep in stock. You can search, edit, delete, and set a low-stock alert level. Selling price and cost price are kept separate. Your inventory is saved in this browser on this computer.': 'Ongeza bidhaa unazoweka stoku. Unaweza kutafuta, kuhariri, kufuta na kuweka kiwango cha arifa ya stoku ndogo. Bei ya kuuza na bei ya gharama huhifadhiwa kando. Stoku yako huhifadhiwa kwenye kivinjari hiki na kompyuta hii.',
  'Product name': 'Jina la bidhaa',
  'Quantity in stock': 'Kiasi kilichopo stoku',
  'Selling price (per item)': 'Bei ya kuuza (kwa kila bidhaa)',
  'Cost price (per item)': 'Bei ya gharama (kwa kila bidhaa)',
  'Selling price per item (TZS)': 'Bei ya kuuza kwa kila bidhaa (TZS)',
  'Cost price per item (TZS)': 'Bei ya gharama kwa kila bidhaa (TZS)',
  'What this product costs you. This is used to calculate gross profit.': 'Gharama ya bidhaa hii kwako. Hutumika kukokotoa faida ghafi.',
  'Low-stock alert level': 'Kiwango cha arifa ya stoku ndogo',
  'Products at or below this number will be flagged.': 'Bidhaa zenye kiasi hiki au pungufu zitawekewa alama.',
  'Notes (optional)': 'Maelezo (si lazima)',
  'Product cost:': 'Gharama ya bidhaa:',
  'set a reliable cost in Inventory before selling. New sales save this cost. Older sales without a saved cost remain unknown.': 'weka gharama sahihi kwenye Bidhaa na stoku kabla ya kuuza. Mauzo mapya huhifadhi gharama hii. Gharama ya mauzo ya zamani isiyohifadhiwa hubaki haijulikani.',
  'Edit': 'Hariri',
  'Delete': 'Futa',
  'Add product': 'Ongeza bidhaa',
  'Cancel edit': 'Ghairi uhariri',
  'Search products': 'Tafuta bidhaa',
  'Search by name or notes...': 'Tafuta kwa jina au maelezo...',
  'No products yet. Add your first product above.': 'Bado hakuna bidhaa. Ongeza bidhaa yako ya kwanza hapo juu.',
  'Record stock purchase': 'Rekodi ununuzi wa stoku',
  'Adding stock changes Inventory. Only the amount actually paid is recorded as Cashbook money spent. Stock cost affects profit when the items are sold, not when stock is purchased.': 'Kuongeza stoku hubadilisha Bidhaa na stoku. Kiasi kilicholipwa pekee ndicho kinachorekodiwa kama fedha zilizotumika kwenye Kitabu cha fedha. Gharama ya stoku huathiri faida bidhaa zinapouzwa, si zinaponunuliwa.',
  'If the current product cost is known, each purchase updates it using the weighted average of current stock and the new purchase. If the old stock cost is unknown, the app leaves cost unknown rather than guessing.': 'Ikiwa gharama ya sasa ya bidhaa inajulikana, kila ununuzi huisasisha kwa wastani wa gharama ya stoku iliyopo na ununuzi mpya. Ikiwa gharama ya stoku ya awali haijulikani, programu huiacha haijulikani badala ya kubahatisha.',
  'Purchase date': 'Tarehe ya ununuzi',
  'Quantity added': 'Kiasi kilichoongezwa',
  'Purchase cost per item (TZS)': 'Gharama ya ununuzi kwa kila bidhaa (TZS)',
  'Total purchase cost (TZS)': 'Jumla ya gharama ya ununuzi (TZS)',
  'Amount actually paid now (TZS)': 'Kiasi halisi kilicholipwa sasa (TZS)',
  'Leave 0 if you have not paid yet. You can record later payments on the purchase record.': 'Weka 0 ikiwa bado hujalipa. Unaweza kurekodi malipo ya baadaye kwenye rekodi ya ununuzi.',
  'Stock purchase history': 'Historia ya ununuzi wa stoku',
  'No stock purchases recorded yet.': 'Bado hakuna ununuzi wa stoku uliorekodiwa.',
  'Record a sale to keep a history and update your inventory. Sales and inventory are saved in this browser on this computer.': 'Rekodi mauzo ili kuhifadhi historia na kusasisha stoku yako. Mauzo na stoku huhifadhiwa kwenye kivinjari hiki na kompyuta hii.',
  'Date': 'Tarehe',
  'Product': 'Bidhaa',
  'Quantity sold': 'Kiasi kilichouzwa',
  'Selling price per item': 'Bei ya kuuza kwa kila bidhaa',
  'Sale total (TZS, calculated automatically)': 'Jumla ya mauzo (TZS, hukokotolewa kiotomatiki)',
  'Record sale': 'Rekodi mauzo',
  'Sales history': 'Historia ya mauzo',
  'Each sale below clearly labels the inventory change it caused, so you can use it as a stock reference.': 'Kila mauzo hapa chini yanaonyesha mabadiliko ya stoku yaliyosababishwa, ili uweze kuyatumia kufuatilia stoku.',
  'Payment received now (TZS, optional)': 'Kiasi kilichopokelewa sasa (TZS, si lazima)',
  'Enter only the amount actually received now. Leave 0 for an unpaid sale.': 'Weka kiasi ulichopokea sasa pekee. Weka 0 ikiwa mauzo hayajalipwa.',
  'Payment date': 'Tarehe ya malipo',
  'Filter by product': 'Chuja kwa bidhaa',
  'Type a product name...': 'Andika jina la bidhaa...',
  'Filter by date': 'Chuja kwa tarehe',
  'No sales recorded yet.': 'Bado hakuna mauzo yaliyorekodiwa.',
  'For the selected dates: net profit = sales revenue − refunds − the saved cost of products sold − shop operating expenses. An expense or stock purchase is not also counted as product cost.': 'Kwa tarehe zilizochaguliwa: faida halisi = mapato ya mauzo − marejesho − gharama iliyohifadhiwa ya bidhaa zilizouzwa − gharama za uendeshaji wa duka. Gharama ya ununuzi wa stoku haihesabiwi tena kama gharama ya bidhaa zilizouzwa.',
  'Product cost is saved on each new sale. Older sales without a saved cost remain unknown rather than being recalculated from today’s Inventory. Cashbook balance is shown separately in Cashbook and is not profit.': 'Gharama ya bidhaa huhifadhiwa kwenye kila mauzo mapya. Gharama ya mauzo ya zamani isiyohifadhiwa hubaki haijulikani badala ya kukokotolewa upya kwa kutumia stoku ya leo. Salio la Kitabu cha fedha huonyeshwa kando na si faida.',
  'Older Cashbook outflows without a profit category are marked unclassified and excluded from profit until you edit and classify them. Only classify an outflow as a shop expense if that is what it was.': 'Matumizi ya zamani ya Kitabu cha fedha yasiyo na aina ya faida huwekewa alama ya hayajaainishwa na hayaondolewi kwenye faida hadi uyahariri na kuyaainisha. Yaainishe kama gharama za duka ikiwa kweli yalikuwa gharama za duka.',
  'From date': 'Kuanzia tarehe',
  'To date': 'Hadi tarehe',
  'Group chart by': 'Panga chati kwa',
  'Day': 'Siku',
  'Week': 'Wiki',
  'Month': 'Mwezi',
  'Sales and net profit (by selected group)': 'Mauzo na faida halisi (kwa kundi lililochaguliwa)',
  'Sales details': 'Maelezo ya mauzo',
  'Sales revenue (TZS)': 'Mapato ya mauzo (TZS)',
  'Returns/refunds (TZS)': 'Bidhaa zilizorejeshwa/marejesho (TZS)',
  'Product cost (TZS)': 'Gharama ya bidhaa (TZS)',
  'Returned product cost restored (TZS)': 'Gharama ya bidhaa zilizorejeshwa iliyorejeshwa (TZS)',
  'Profit before operating expenses (TZS)': 'Faida kabla ya gharama za uendeshaji (TZS)',
  'Quantity': 'Kiasi',
  'Sales revenue': 'Mapato ya mauzo',
  'Product cost': 'Gharama ya bidhaa',
  'Gross profit': 'Faida ghafi',
  'Gross profit (known cost)': 'Faida ghafi (gharama inajulikana)',
  'Gross loss (known cost)': 'Hasara ghafi (gharama inajulikana)',
  'Profit margin': 'Kiwango cha faida',
  'No sales in this date range yet.': 'Bado hakuna mauzo katika kipindi hiki.',
  'The Cashbook shows money actually received and spent. Sale payments, sale refunds, and stock purchase payments are linked to their records and flow here automatically. Do not enter those same payments again manually.': 'Kitabu cha fedha huonyesha fedha zilizopokelewa na kutumika kweli. Malipo ya mauzo, marejesho ya mauzo na malipo ya ununuzi wa stoku huunganishwa na rekodi zake na kuonekana hapa kiotomatiki. Usiyaingize tena malipo hayo mwenyewe.',
  'Use Inventory to record stock purchases. Record shop operating expenses here and classify older outflows before including them in profit. Cashbook balance is money on hand; it is not profit.': 'Tumia Bidhaa na stoku kurekodi ununuzi wa stoku. Rekodi gharama za uendeshaji wa duka hapa na uainishe matumizi ya zamani kabla ya kuyajumuisha kwenye faida. Salio la Kitabu cha fedha ni fedha ulizonazo; si faida.',
  'money received': 'fedha zilizoingia',
  'money spent': 'fedha zilizotumika',
  'Opening balance (optional)': 'Salio la mwanzo (si lazima)',
  'Opening balance (TZS, optional)': 'Salio la mwanzo (TZS, si lazima)',
  'The amount you already had before these entries.': 'Kiasi ulichokuwa nacho kabla ya maingizo haya.',
  'Save opening balance': 'Hifadhi salio la mwanzo',
  'Add cashbook entry': 'Ongeza ingizo la kitabu cha fedha',
  'Type': 'Aina',
  'Money received (in)': 'Fedha zilizoingia',
  'Money spent (out)': 'Fedha zilizotumika',
  'Description': 'Maelezo',
  'Category': 'Aina ya matumizi/mapato',
  'e.g. Supplies, Rent, Sale': 'mf. Vifaa, Pango, Mauzo',
  'Amount': 'Kiasi cha fedha',
  'Amount (TZS)': 'Kiasi (TZS)',
  'How to count this outflow': 'Jinsi ya kuhesabu fedha hizi zilizotumika',
  'Shop operating expense (subtract from profit)': 'Gharama ya uendeshaji wa duka (toa kwenye faida)',
  'Stock purchase (Cashbook only)': 'Ununuzi wa stoku (Kitabu cha fedha pekee)',
  'Stock purchase': 'Ununuzi wa stoku',
  'Other / not a profit expense': 'Nyingine / si gharama ya faida',
  'Past outflows without a saved category need to be classified before they affect profit.': 'Matumizi ya zamani yasiyo na aina iliyohifadhiwa lazima yaainishwe kabla ya kuathiri faida.',
  'Payment method': 'Njia ya malipo',
  'Cash': 'Taslimu',
  'Mobile money': 'Pesa kwa simu',
  'Card': 'Kadi',
  'Bank': 'Benki',
  'Add entry': 'Ongeza ingizo',
  'Entries': 'Maingizo',
  'Search': 'Tafuta',
  'Search description or category...': 'Tafuta maelezo au aina...',
  'Category...': 'Aina...',
  'Filter by category': 'Chuja kwa aina',
  'Filter by payment method': 'Chuja kwa njia ya malipo',
  'All': 'Zote',
  'Not specified (from sale/refund)': 'Haijabainishwa (kutoka mauzo/marejesho)',
  'Not specified': 'Haijabainishwa',
  'Sale': 'Mauzo',
  'Refund': 'Marejesho ya fedha',
  'Refund: {0}': 'Marejesho ya fedha: {0}',
  'Money in': 'Fedha zilizoingia',
  'Money out': 'Fedha zilizotumika',
  'Money in (TZS)': 'Fedha zilizoingia (TZS)',
  'Money out (TZS)': 'Fedha zilizotumika (TZS)',
  'Running balance (TZS)': 'Salio linaloendelea (TZS)',
  'Running balance': 'Salio linaloendelea',
  'Source': 'Chanzo',
  'Actions': 'Vitendo',
  'No cashbook entries yet.': 'Bado hakuna maingizo kwenye kitabu cha fedha.',
  'This section will be added later. Here you will be able to save customer contact details.': 'Sehemu hii itaongezwa baadaye. Hapa utaweza kuhifadhi maelezo ya mawasiliano ya wateja.',
  'This section will be added later. Here you will be able to write and save business notes.': 'Sehemu hii itaongezwa baadaye. Hapa utaweza kuandika na kuhifadhi maelezo ya biashara.',
  'This section will be added later. Here you will be able to write and save message drafts.': 'Sehemu hii itaongezwa baadaye. Hapa utaweza kuandika na kuhifadhi rasimu za ujumbe.',
  'This section will be added later. Here you will be able to track basic income and expenses.': 'Sehemu hii itaongezwa baadaye. Hapa utaweza kufuatilia mapato na matumizi ya msingi.',
  'This section will be added later. Real AI is not connected yet. In the future, this is where you could ask business questions and get help.': 'Sehemu hii itaongezwa baadaye. AI halisi bado haijaunganishwa. Baadaye utaweza kuuliza maswali ya biashara na kupata msaada hapa.',

  'No products match your search.': 'Hakuna bidhaa inayolingana na utafutaji wako.',
  'Products: {0} | Low stock: {1} | Missing cost price: {2}': 'Bidhaa: {0} | Stoku ndogo: {1} | Bei ya gharama haijawekwa: {2}',
  'Low stock': 'Stoku ndogo',
  'Quantity in stock: {0}': 'Kiasi kilichopo stoku: {0}',
  'Selling price (per item): {0}': 'Bei ya kuuza (kwa kila bidhaa): {0}',
  'Cost price (per item): Not set yet — click Edit to add it.': 'Bei ya gharama (kwa kila bidhaa): Bado haijawekwa — bofya Hariri ili kuiweka.',
  'Cost price (per item): {0}': 'Bei ya gharama (kwa kila bidhaa): {0}',
  'Low-stock alert level: {0}': 'Kiwango cha arifa ya stoku ndogo: {0}',
  'Notes: {0}': 'Maelezo: {0}',
  'Delete "{0}" from inventory?': 'Ufute "{0}" kwenye stoku?',
  'Save changes': 'Hifadhi mabadiliko',
  'No products available (add products in Inventory first)': 'Hakuna bidhaa. (Ongeza bidhaa kwenye Bidhaa na stoku kwanza.)',
  'Select a product': 'Chagua bidhaa',
  '(In stock: {0})': '(Ipo stoku: {0})',
  'Choose a product to see how many are currently in stock.': 'Chagua bidhaa ili kuona kiasi kilichopo stoku.',
  'Current stock for "{0}": {1}. Recording this sale can reduce that stock.': 'Stoku ya sasa ya "{0}": {1}. Kurekodi mauzo haya kunaweza kupunguza stoku hiyo.',
  'Not enough stock. You entered {0}, but only {1} are available. The sale cannot be recorded.': 'Stoku haitoshi. Umeweka {0}, lakini {1} pekee ndizo zilizopo. Mauzo haya hayawezi kurekodiwa.',
  'No sales match your filters.': 'Hakuna mauzo yanayolingana na vichujio vyako.',
  'Quantity sold: {0}': 'Kiasi kilichouzwa: {0}',
  'Selling price per item: {0}': 'Bei ya kuuza kwa kila bidhaa: {0}',
  'Sale total: {0}': 'Jumla ya mauzo: {0}',
  'Inventory change caused by this sale (stock reference): {0} → {1} (reduced by {2})': 'Mabadiliko ya stoku kutokana na mauzo haya (kumbukumbu ya stoku): {0} → {1} (imepungua kwa {2})',
  'Please select a product from your inventory before recording a sale.': 'Tafadhali chagua bidhaa kwenye stoku yako kabla ya kurekodi mauzo.',
  'Please enter a valid date, quantity sold, and selling price.': 'Tafadhali weka tarehe, kiasi kilichouzwa na bei ya kuuza sahihi.',
  'Record this sale for "{0}"?\n\nQuantity sold: {1}\nThis will reduce inventory from {2} to {3}.\n\nClick OK to record the sale and reduce inventory, or Cancel to stop.': 'Unataka kurekodi mauzo haya ya "{0}"?\n\nKiasi kilichouzwa: {1}\nStoku itapungua kutoka {2} hadi {3}.\n\nBofya Sawa kurekodi mauzo na kupunguza stoku, au Ghairi kusitisha.',
  'Sale not recorded. Inventory was not changed.': 'Mauzo hayakurekodiwa. Stoku haikubadilishwa.',
  'Week of {0}': 'Wiki ya {0}',
  'Total sales revenue': 'Jumla ya mapato ya mauzo',
  'Total product costs': 'Jumla ya gharama za bidhaa',
  'Total gross profit': 'Jumla ya faida ghafi',
  '* {0} sale(s) in this date range are missing a product cost price. Totals for product costs and gross profit include only sales with a known cost price. Add the cost price in Inventory to update these figures.': '* Mauzo {0} katika kipindi hiki hayana bei ya gharama ya bidhaa. Jumla ya gharama za bidhaa na faida ghafi zinajumuisha mauzo yenye bei ya gharama pekee. Weka bei ya gharama kwenye Bidhaa na stoku ili kusasisha takwimu hizi.',
  'Cost price not set': 'Bei ya gharama haijawekwa',
  'N/A': 'Haipatikani',
  'Not enough data to draw a chart for this date range. Record a sale in the selected dates to see sales and gross profit over time.': 'Data haitoshi kuchora chati ya kipindi hiki. Rekodi mauzo katika tarehe zilizochaguliwa ili kuona mauzo na faida ghafi kwa muda.',
  'Not enough data to draw a chart for this date range.': 'Data haitoshi kuchora chati ya kipindi hiki.',
  'Some groups include sales with missing product cost prices, so gross profit cannot be fully calculated for those groups until you add cost prices in Inventory.': 'Baadhi ya makundi yana mauzo yasiyo na bei ya gharama ya bidhaa, kwa hivyo faida ghafi haiwezi kukokotolewa kikamilifu hadi uongeze bei za gharama kwenye Bidhaa na stoku.',
  'Money received (selected date range)': 'Fedha zilizoingia (kipindi cha tarehe kilichochaguliwa)',
  'Money spent (selected date range)': 'Fedha zilizotumika (kipindi cha tarehe kilichochaguliwa)',
  'Difference (selected date range)': 'Tofauti (kipindi cha tarehe kilichochaguliwa)',
  'Opening balance: {0} | Current balance (all entries): {1}. Totals above are for the selected date range.': 'Salio la mwanzo: {0} | Salio la sasa (maingizo yote): {1}. Jumla zilizo juu ni za kipindi cha tarehe kilichochaguliwa.',
  'No entries match your filters.': 'Hakuna maingizo yanayolingana na vichujio vyako.',
  'From sale payment': 'Kutoka malipo ya mauzo',
  'From sale (assumed paid)': 'Kutoka mauzo (yanachukuliwa kuwa yamelipwa)',
  'From refund (automatic)': 'Kutoka marejesho (kiotomatiki)',
  'From stock purchase payment': 'Kutoka malipo ya ununuzi wa stoku',
  'Stock purchase payment: {0}': 'Malipo ya ununuzi wa stoku: {0}',
  'View purchase': 'Tazama ununuzi',
  'Cash receipt only (not profit)': 'Fedha iliyoingia pekee (si faida)',
  'Refund (reduces profit)': 'Marejesho (hupunguza faida)',
  'Shop operating expense': 'Gharama ya uendeshaji wa duka',
  'Not included in profit': 'Haijajumuishwa kwenye faida',
  'Needs classification': 'Inahitaji kuainishwa',
  'Cashbook balance is separate from profit: {0}': 'Salio la Kitabu cha fedha ni tofauti na faida: {0}',
  'Delete this stock purchase payment of {0}?': 'Ufute malipo haya ya ununuzi wa stoku ya {0}?',
  'Manage purchase payments ({0})': 'Dhibiti malipo ya ununuzi ({0})',
  'Payment of {0} paid on {1} via {2}': 'Malipo ya {0} yaliyolipwa tarehe {1} kupitia {2}',
  'Remaining amount to pay: {0}': 'Kiasi kilichobaki kulipa: {0}',
  'Record purchase payment': 'Rekodi malipo ya ununuzi',
  'Payment amount (TZS)': 'Kiasi cha malipo (TZS)',
  'Please enter a valid product, date, quantity, and cost.': 'Tafadhali weka bidhaa, tarehe, kiasi na gharama sahihi.',
  'Amount paid cannot exceed the total purchase cost.': 'Kiasi kilicholipwa hakiwezi kuzidi jumla ya gharama ya ununuzi.',
  'Quantity added: {0}': 'Kiasi kilichoongezwa: {0}',
  'Purchase cost per item: {0}': 'Gharama ya ununuzi kwa kila bidhaa: {0}',
  'Total purchase cost: {0}': 'Jumla ya gharama ya ununuzi: {0}',
  'Paid so far: {0}': 'Kilicholipwa hadi sasa: {0}',
  'Still to pay: {0}': 'Bado cha kulipa: {0}',
  'Payment history not verified': 'Historia ya malipo haijathibitishwa',
  'Partly paid; earlier history not verified': 'Yamelipwa kwa sehemu; historia ya awali haijathibitishwa',
  'Not verified': 'Haijathibitishwa',
  'Only payments recorded as verified are included here. Check any earlier payments before recording a new one.': 'Hapa yanajumuishwa malipo yaliyorekodiwa kuwa yamethibitishwa pekee. Kagua malipo yoyote ya awali kabla ya kurekodi mapya.',
  'Record return or refund': 'Rekodi bidhaa iliyorejeshwa au marejesho ya fedha',
  'Edit return or refund': 'Hariri bidhaa iliyorejeshwa au marejesho ya fedha',
  'Manage returns/refunds ({0})': 'Dhibiti bidhaa zilizorejeshwa/marejesho ({0})',
  'No returns or refunds recorded.': 'Hakuna bidhaa zilizorejeshwa au marejesho yaliyorekodiwa.',
  'Refund of {0} on {1}; quantity returned: {2}': 'Marejesho ya {0} tarehe {1}; kiasi kilichorejeshwa: {2}',
  'Refund date': 'Tarehe ya marejesho',
  'Amount actually refunded (TZS)': 'Kiasi halisi kilichorejeshwa (TZS)',
  'Quantity returned to stock': 'Kiasi kilichorejeshwa stokuni',
  'Refund method': 'Njia ya kurejesha fedha',
  'Only enter money actually refunded. Returned quantity is added back to Inventory and its saved sale cost is removed from profit.': 'Weka fedha zilizorejeshwa kweli pekee. Kiasi kilichorejeshwa huongezwa tena stokuni na gharama yake iliyohifadhiwa huondolewa kwenye faida.',
  'Enter a refund amount or returned quantity, with a valid date and payment method.': 'Weka kiasi cha marejesho au kiasi cha bidhaa kilichorejeshwa, pamoja na tarehe na njia sahihi ya malipo.',
  'Refunds cannot exceed the sale total.': 'Marejesho hayawezi kuzidi jumla ya mauzo.',
  'Returned quantity cannot exceed the quantity sold.': 'Kiasi kilichorejeshwa hakiwezi kuzidi kiasi kilichouzwa.',
  'This product is no longer in Inventory, so its returned stock cannot be updated.': 'Bidhaa hii haipo tena kwenye stoku, kwa hivyo kiasi chake kilichorejeshwa hakiwezi kusasishwa.',
  'There is not enough current stock to reduce the recorded return.': 'Stoku ya sasa haitoshi kupunguza kiasi kilichorekodiwa kuwa kilirejeshwa.',
  'Delete this refund and reverse its returned stock?': 'Ufute marejesho haya na uondoe kiasi chake kilichorejeshwa stokuni?',
  'There is not enough current stock to reverse this return. The refund was not deleted.': 'Stoku ya sasa haitoshi kuondoa kiasi hiki kilichorejeshwa. Marejesho hayakufutwa.',
  'Cancel refund edit': 'Ghairi uhariri wa marejesho',
  'Returns and refunds': 'Bidhaa zilizorejeshwa na marejesho',
  'Product cost of items sold': 'Gharama ya bidhaa zilizouzwa',
  'Product cost of items sold (after returns)': 'Gharama ya bidhaa zilizouzwa (baada ya marejesho)',
  'Cost of returned items restored': 'Gharama ya bidhaa zilizorejeshwa iliyorejeshwa',
  'Gross profit after refunds': 'Faida ghafi baada ya marejesho',
  'Shop operating expenses': 'Gharama za uendeshaji wa duka',
  'Net profit': 'Faida halisi',
  'Net profit (known costs)': 'Faida halisi (gharama zinazojulikana)',
  'Unclassified Cashbook outflows (not included in profit)': 'Matumizi ya Kitabu cha fedha yasiyoainishwa (hayajajumuishwa kwenye faida)',
  '* {0} sale(s) in this date range have no cost saved at the time of sale. Net profit includes only known product costs, so the shown profit is incomplete.': '* Mauzo {0} katika kipindi hiki hayana gharama iliyohifadhiwa wakati wa mauzo. Faida halisi inajumuisha gharama za bidhaa zinazojulikana pekee, kwa hivyo faida inayoonyeshwa haijakamilika.',
  '{0} older Cashbook outflow(s) totaling {1} are unclassified and are not subtracted from profit. Edit each entry and choose its correct profit category.': 'Matumizi {0} ya zamani ya Kitabu cha fedha yenye jumla ya {1} hayajaainishwa na hayajatolewa kwenye faida. Hariri kila ingizo na uchague aina yake sahihi ya faida.',
  'No sales, refunds, or shop expenses in this date range.': 'Hakuna mauzo, marejesho au gharama za duka katika kipindi hiki.',
  '* A group with a missing sale-time product cost shows net profit before that unknown cost.': '* Kundi lisilo na gharama ya bidhaa iliyohifadhiwa wakati wa mauzo linaonyesha faida halisi kabla ya gharama hiyo isiyojulikana.',
  'Refunds and returns': 'Marejesho ya fedha na bidhaa',
  'Profit before operating expenses': 'Faida kabla ya gharama za uendeshaji',
  'Margin': 'Kiwango cha faida',
  'Profit category': 'Aina ya faida',
  'Confirm payment history is reviewed': 'Thibitisha kuwa historia ya malipo imekaguliwa',
  'Confirm that the payments listed here are the complete, verified payment history for this sale?': 'Thibitisha kuwa malipo yaliyoorodheshwa hapa ndiyo historia kamili na iliyothibitishwa ya malipo ya mauzo haya?',
  'Shop expenses': 'Gharama za duka',
  'View sale': 'Tazama mauzo',
  'A sale payment with the same date, amount, and method is already in the Cashbook. If it is the same sale, cancel and use the sale record. Continue only if this is a separate receipt.': 'Malipo ya mauzo yenye tarehe, kiasi na njia hii tayari yapo kwenye Kitabu cha fedha. Ikiwa ni mauzo hayo hayo, ghairi na utumie rekodi ya mauzo. Endelea tu ikiwa haya ni mapato tofauti.',
  'A stock purchase payment with this date, amount, and method is already linked to Inventory. Cancel to avoid counting it twice, or continue only if it is a separate purchase.': 'Malipo ya ununuzi wa stoku yenye tarehe, kiasi na njia hii tayari yameunganishwa na Bidhaa na stoku. Ghairi ili kuepuka kuhesabu mara mbili, au endelea tu ikiwa ni ununuzi tofauti.',
  'A refund with this date, amount, and method is already linked to a sale. Cancel to avoid counting it twice, or continue only if it is a separate refund.': 'Marejesho yenye tarehe, kiasi na njia hii tayari yameunganishwa na mauzo. Ghairi ili kuepuka kuhesabu mara mbili, au endelea tu ikiwa ni marejesho tofauti.',
  'A matching linked {0} is already in the Cashbook. Cancel to avoid counting it twice, or continue only if this is separate money.': 'Ingizo linalolingana la {0} tayari limeunganishwa kwenye Kitabu cha fedha. Ghairi ili kuepuka kuhesabu mara mbili, au endelea tu ikiwa ni fedha tofauti.',
  'sale payment': 'malipo ya mauzo',
  'refund': 'marejesho ya fedha',
  'stock purchase payment': 'malipo ya ununuzi wa stoku',
  'Possible duplicate (excluded from totals)': 'Huenda limerudiwa (halijajumuishwa kwenye jumla)',
  'Count as separate': 'Hesabu kama ingizo tofauti',
  'Count this entry as separate money in addition to the linked record?': 'Hesabu ingizo hili kama fedha tofauti pamoja na rekodi iliyounganishwa?',
  'Payment status: {0} | Received: {1} | Balance due: {2}': 'Hali ya malipo: {0} | Kilichopokelewa: {1} | Salio linalodaiwa: {2}',
  'Paid': 'Yamelipwa',
  'Partly paid': 'Yamelipwa kwa sehemu',
  'Unpaid': 'Hayajalipwa',
  'Paid (assumed from existing sale)': 'Yamelipwa (kama ilivyodhaniwa kwa mauzo ya awali)',
  'Manage payments ({0})': 'Dhibiti malipo ({0})',
  'No payments recorded yet.': 'Bado hakuna malipo yaliyorekodiwa.',
  'Payment of {0} received on {1} via {2}': 'Malipo ya {0} yaliyopokelewa tarehe {1} kupitia {2}',
  'Record another payment': 'Rekodi malipo mengine',
  'Record payment': 'Rekodi malipo',
  'Save payment': 'Hifadhi malipo',
  'Edit payment': 'Hariri malipo',
  'Cancel payment edit': 'Ghairi uhariri wa malipo',
  'Payment amount': 'Kiasi cha malipo',
  'Enter an amount up to the balance due. To correct a payment, choose Edit beside it.': 'Weka kiasi kisichozidi salio linalodaiwa. Ili kusahihisha malipo, chagua Hariri pembeni yake.',
  'The sale is fully paid. Edit or remove an existing payment to correct it.': 'Mauzo yamelipwa kikamilifu. Hariri au ondoa malipo yaliyopo ili kuyasahihisha.',
  'Enter a payment greater than zero.': 'Weka kiasi cha malipo kinachozidi sifuri.',
  'Payment cannot exceed the remaining balance.': 'Malipo hayawezi kuzidi salio linalodaiwa.',
  'Please enter a valid payment date, amount, and method.': 'Tafadhali weka tarehe, kiasi na njia sahihi ya malipo.',
  'Delete this sale payment of {0}?': 'Ufute malipo haya ya mauzo ya {0}?',
  'Sale payment: {0}': 'Malipo ya mauzo: {0}',
  'Sale payment (assumed paid): {0}': 'Malipo ya mauzo (yanachukuliwa kuwa yamelipwa): {0}',
  'Sale payment recorded.': 'Malipo ya mauzo yamerekodiwa.',
  'Sale payment updated.': 'Malipo ya mauzo yamesasishwa.',
  'Sale payment removed.': 'Malipo ya mauzo yameondolewa.',
  'Entered by you': 'Umeweka wewe',
  'Edit cashbook entry': 'Hariri ingizo la kitabu cha fedha',
  'Delete this cashbook entry?\n\n{0}': 'Ufute ingizo hili la kitabu cha fedha?\n\n{0}',
  'Backup downloaded. Keep this file somewhere safe on your device.': 'Nakala rudufu imepakuliwa. Hifadhi faili hili mahali salama kwenye kifaa chako.',
  'Please choose a backup file first.': 'Tafadhali chagua faili la nakala rudufu kwanza.',
  'Restore data from this backup file?\n\nThis will replace the saved business data in this browser with the data from the backup file.\n\nClick OK to restore, or Cancel to keep your current data.': 'Unataka kurejesha data kutoka faili hili la nakala rudufu?\n\nData ya biashara iliyohifadhiwa kwenye kivinjari hiki itabadilishwa na data ya faili hili.\n\nBofya Sawa kurejesha, au Ghairi kuhifadhi data yako ya sasa.',
  'Restore cancelled. Your current data was not changed.': 'Urejeshaji umeghairiwa. Data yako ya sasa haikubadilishwa.',
  'This file does not look like a valid DukaSmart backup. No data was changed.': 'Faili hili halionekani kuwa nakala rudufu halali ya DukaSmart. Hakuna data iliyobadilishwa.',
  'Backup restored. Your saved app data in this browser has been replaced with the backup data.': 'Nakala rudufu imerejeshwa. Data ya programu iliyohifadhiwa kwenye kivinjari hiki imebadilishwa na data ya nakala rudufu.',
  'Could not read this backup file. Please choose a valid backup file. No data was changed.': 'Imeshindikana kusoma faili hili la nakala rudufu. Tafadhali chagua faili halali. Hakuna data iliyobadilishwa.',
  'Could not read this file. No data was changed.': 'Imeshindikana kusoma faili hili. Hakuna data iliyobadilishwa.'
};

let currentLanguage = localStorage.getItem(LANGUAGE_STORAGE_KEY) === 'sw' ? 'sw' : 'en';
const languageSelect = document.getElementById('languageSelect');
const staticTextNodes = [];
const staticAttributes = [];
const textWalker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
let textNode;
while ((textNode = textWalker.nextNode())) {
  if (textNode.nodeValue.trim()) {
    staticTextNodes.push({ node: textNode, original: textNode.nodeValue });
  }
}
document.querySelectorAll('[placeholder], [aria-label], [title]').forEach((element) => {
  ['placeholder', 'aria-label', 'title'].forEach((attribute) => {
    if (element.hasAttribute(attribute)) {
      staticAttributes.push({ element, attribute, original: element.getAttribute(attribute) });
    }
  });
});
const originalDocumentTitle = document.title;

function t(text, ...values) {
  const template = currentLanguage === 'sw' ? (SW_TRANSLATIONS[text] || text) : text;
  return template.replace(/\{(\d+)\}/g, (match, index) => (
    values[Number(index)] === undefined ? match : String(values[Number(index)])
  ));
}

function applyStaticTranslations() {
  staticTextNodes.forEach(({ node, original }) => {
    const leading = original.match(/^\s*/)[0];
    const trailing = original.match(/\s*$/)[0];
    node.nodeValue = leading + t(original.trim()) + trailing;
  });
  staticAttributes.forEach(({ element, attribute, original }) => {
    element.setAttribute(attribute, t(original));
  });
  document.title = t(originalDocumentTitle);
  document.documentElement.lang = currentLanguage;
}

function setLanguage(language) {
  const pendingSalePaymentForms = getSalePaymentFormStates();
  currentLanguage = language === 'sw' ? 'sw' : 'en';
  localStorage.setItem(LANGUAGE_STORAGE_KEY, currentLanguage);
  languageSelect.value = currentLanguage;
  applyStaticTranslations();
  renderDashboard();
  renderTasks();
  renderInventory();
  renderStockPurchases();
  renderSales();
  restoreSalePaymentFormStates(pendingSalePaymentForms);
  renderProfitTracker();
  renderCashbook();
  if (editingInventoryId) {
    inventorySubmitBtn.textContent = t('Save changes');
  }
  if (editingCashbookEntryId) {
    cashbookFormTitle.textContent = t('Edit cashbook entry');
    cashbookSubmitBtn.textContent = t('Save changes');
  }
}

languageSelect.value = currentLanguage;
languageSelect.addEventListener('change', () => setLanguage(languageSelect.value));
applyStaticTranslations();

// Find important parts of the page so we can use them in code.
const navButtons = document.querySelectorAll('.nav-btn');
const sections = document.querySelectorAll('.section');
const mainNav = document.getElementById('mainNav');
const navToggle = document.getElementById('navToggle');
const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');
const taskEmpty = document.getElementById('taskEmpty');

let tasks = [];

// Show one section and hide the others.
function showSection(sectionId) {
  sections.forEach((section) => {
    const isActive = section.id === sectionId;
    section.classList.toggle('active', isActive);
    section.hidden = !isActive;
  });

  navButtons.forEach((button) => {
    const isActive = button.dataset.section === sectionId;
    button.classList.toggle('active', isActive);
    if (isActive) {
      button.setAttribute('aria-current', 'page');
    } else {
      button.removeAttribute('aria-current');
    }
  });
}

function setNavigationOpen(isOpen) {
  navToggle.setAttribute('aria-expanded', String(isOpen));
  mainNav.classList.toggle('is-open', isOpen);
}

navToggle.addEventListener('click', () => {
  setNavigationOpen(navToggle.getAttribute('aria-expanded') !== 'true');
});

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') {
    setNavigationOpen(false);
    navToggle.focus();
  }
});

// Set up the navigation buttons.
navButtons.forEach((button) => {
  button.addEventListener('click', () => {
    showSection(button.dataset.section);
    setNavigationOpen(false);
    if (window.matchMedia('(max-width: 700px)').matches) {
      navToggle.focus();
    }
  });
});

// Load tasks that were saved earlier in this browser.
function loadTasks() {
  const saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    try {
      tasks = JSON.parse(saved);
      if (!Array.isArray(tasks)) {
        tasks = [];
      }
    } catch (error) {
      tasks = [];
    }
  } else {
    tasks = [];
  }
  renderTasks();
}

// Save the current list of tasks in this browser.
function saveTasks() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
}

// Show the tasks on the page.
function renderTasks() {
  taskList.innerHTML = '';

  if (tasks.length === 0) {
    taskEmpty.style.display = 'block';
    return;
  }

  taskEmpty.style.display = 'none';

  tasks.forEach((task, index) => {
    const item = document.createElement('li');
    item.className = 'task-item' + (task.completed ? ' completed' : '');

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.id = 'task-' + index;
    checkbox.checked = Boolean(task.completed);
    checkbox.addEventListener('change', () => {
      toggleTask(index);
    });

    const label = document.createElement('label');
    label.setAttribute('for', checkbox.id);

    const text = document.createElement('span');
    text.textContent = task.text;

    label.appendChild(text);
    item.appendChild(checkbox);
    item.appendChild(label);
    taskList.appendChild(item);
  });
}

// Add a new task from the input box.
function addTask() {
  const taskText = taskInput.value.trim();

  // If the box is empty, do nothing.
  if (taskText === '') {
    taskInput.focus();
    return;
  }

  tasks.push({ text: taskText, completed: false });
  saveTasks();
  renderTasks();

  taskInput.value = '';
  taskInput.focus();
}

// Mark a task as complete or not complete.
function toggleTask(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  renderTasks();
}

// When the "Add task" button is clicked, add the task.
addTaskBtn.addEventListener('click', addTask);

// Allow pressing the Enter key to add a task.
taskInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    addTask();
  }
});

// -------------------------
// Inventory (saved in this browser)
// -------------------------

const INVENTORY_STORAGE_KEY = 'businessAssistantInventory';

const inventoryForm = document.getElementById('inventoryForm');
const inventoryWarning = document.getElementById('inventoryWarning');
const inventoryName = document.getElementById('inventoryName');
const inventoryQuantity = document.getElementById('inventoryQuantity');
const inventoryPrice = document.getElementById('inventoryPrice');
const inventoryCostPrice = document.getElementById('inventoryCostPrice');
const inventoryLowStock = document.getElementById('inventoryLowStock');
const inventoryNotes = document.getElementById('inventoryNotes');
const inventorySearch = document.getElementById('inventorySearch');
const inventoryList = document.getElementById('inventoryList');
const inventoryEmpty = document.getElementById('inventoryEmpty');
const inventorySummary = document.getElementById('inventorySummary');
const inventorySubmitBtn = document.getElementById('inventorySubmitBtn');
const inventoryCancelBtn = document.getElementById('inventoryCancelBtn');
const stockPurchaseForm = document.getElementById('stockPurchaseForm');
const stockPurchaseProduct = document.getElementById('stockPurchaseProduct');
const stockPurchaseDate = document.getElementById('stockPurchaseDate');
const stockPurchaseQuantity = document.getElementById('stockPurchaseQuantity');
const stockPurchaseUnitCost = document.getElementById('stockPurchaseUnitCost');
const stockPurchaseTotal = document.getElementById('stockPurchaseTotal');
const stockPurchasePaidNow = document.getElementById('stockPurchasePaidNow');
const stockPurchasePaymentMethod = document.getElementById('stockPurchasePaymentMethod');
const stockPurchaseWarning = document.getElementById('stockPurchaseWarning');
const stockPurchaseList = document.getElementById('stockPurchaseList');
const stockPurchaseEmpty = document.getElementById('stockPurchaseEmpty');
const STOCK_PURCHASES_STORAGE_KEY = 'businessAssistantStockPurchases';

let inventoryItems = [];
let editingInventoryId = null;
let stockPurchases = [];

// Load saved inventory from this browser.
function loadInventory() {
  const saved = localStorage.getItem(INVENTORY_STORAGE_KEY);
  if (saved) {
    try {
      inventoryItems = JSON.parse(saved);
      if (!Array.isArray(inventoryItems)) {
        inventoryItems = [];
      }
    } catch (error) {
      inventoryItems = [];
    }
  } else {
    inventoryItems = [];
  }

  // Keep existing saved products working. Older products may not have a cost price yet.
  inventoryItems = inventoryItems.map((item) => {
    const hasCostPrice = item.costPrice !== undefined && item.costPrice !== null && item.costPrice !== '';
    return {
      ...item,
      costPrice: hasCostPrice ? Number(item.costPrice) : null
    };
  });

  renderInventory();
}

// Save inventory to this browser.
function saveInventory() {
  localStorage.setItem(INVENTORY_STORAGE_KEY, JSON.stringify(inventoryItems));
}

// Get products that match the search box.
function getFilteredInventoryItems() {
  const searchText = inventorySearch.value.trim().toLowerCase();
  if (searchText === '') {
    return inventoryItems;
  }

  return inventoryItems.filter((item) => {
    const name = String(item.name || '').toLowerCase();
    const notes = String(item.notes || '').toLowerCase();
    return name.includes(searchText) || notes.includes(searchText);
  });
}

// Show inventory on the page.
function renderInventory() {
  const filteredItems = getFilteredInventoryItems();
  inventoryList.innerHTML = '';

  if (inventoryItems.length === 0) {
    inventoryEmpty.style.display = 'block';
    inventoryEmpty.textContent = t('No products yet. Add your first product above.');
  } else if (filteredItems.length === 0) {
    inventoryEmpty.style.display = 'block';
    inventoryEmpty.textContent = t('No products match your search.');
  } else {
    inventoryEmpty.style.display = 'none';
  }

  const lowStockCount = inventoryItems.filter((item) => Number(item.quantity) <= Number(item.lowStockLevel)).length;
  const missingCostCount = inventoryItems.filter((item) => item.costPrice === null || item.costPrice === undefined || Number.isNaN(Number(item.costPrice))).length;
  if (inventoryItems.length === 0) {
    inventorySummary.textContent = '';
  } else {
    inventorySummary.textContent = t('Products: {0} | Low stock: {1} | Missing cost price: {2}', inventoryItems.length, lowStockCount, missingCostCount);
  }

  filteredItems.forEach((item) => {
    const isLowStock = Number(item.quantity) <= Number(item.lowStockLevel);

    const listItem = document.createElement('li');
    listItem.className = 'record-item' + (isLowStock ? ' low-stock' : '');

    const header = document.createElement('div');
    header.className = 'record-header';

    const title = document.createElement('h3');
    title.className = 'record-title';
    title.textContent = item.name;

    if (isLowStock) {
      const badge = document.createElement('span');
      badge.className = 'low-stock-badge';
      badge.textContent = t('Low stock');
      title.appendChild(document.createTextNode(' '));
      title.appendChild(badge);
    }

    header.appendChild(title);

    const details = document.createElement('div');
    details.className = 'record-details';

    const quantityLine = document.createElement('div');
    quantityLine.textContent = t('Quantity in stock: {0}', item.quantity);

    const sellingPriceLine = document.createElement('div');
    sellingPriceLine.textContent = t('Selling price (per item): {0}', formatMoney(item.price));

    const costPriceLine = document.createElement('div');
    if (item.costPrice === null || item.costPrice === undefined || Number.isNaN(Number(item.costPrice))) {
      costPriceLine.textContent = t('Cost price (per item): Not set yet — click Edit to add it.');
    } else {
      costPriceLine.textContent = t('Cost price (per item): {0}', formatMoney(item.costPrice));
    }

    const lowStockLine = document.createElement('div');
    lowStockLine.textContent = t('Low-stock alert level: {0}', item.lowStockLevel);

    details.appendChild(quantityLine);
    details.appendChild(sellingPriceLine);
    details.appendChild(costPriceLine);
    details.appendChild(lowStockLine);

    if (item.notes && String(item.notes).trim() !== '') {
      const notesLine = document.createElement('div');
      notesLine.textContent = t('Notes: {0}', item.notes);
      details.appendChild(notesLine);
    }

    const actions = document.createElement('div');
    actions.className = 'record-actions';

    const editBtn = document.createElement('button');
    editBtn.type = 'button';
    editBtn.className = 'small-btn';
    editBtn.textContent = t('Edit');
    editBtn.addEventListener('click', () => {
      startInventoryEdit(item.id);
    });

    const deleteBtn = document.createElement('button');
    deleteBtn.type = 'button';
    deleteBtn.className = 'small-btn danger';
    deleteBtn.textContent = t('Delete');
    deleteBtn.addEventListener('click', () => {
      deleteInventoryItem(item.id);
    });

    actions.appendChild(editBtn);
    actions.appendChild(deleteBtn);

    listItem.appendChild(header);
    listItem.appendChild(details);
    listItem.appendChild(actions);
    inventoryList.appendChild(listItem);
  });

  // Keep the Sales and Profit Tracker sections up to date when inventory changes.
  if (typeof updateSalesProductOptions === 'function') {
    updateSalesProductOptions();
  }
  if (typeof updateStockPurchaseProductOptions === 'function') {
    updateStockPurchaseProductOptions();
  }
  if (typeof renderProfitTracker === 'function') {
    renderProfitTracker();
  }
  if (typeof renderDashboard === 'function') {
    renderDashboard();
  }
}

// Clear the inventory form and exit edit mode.
function resetInventoryForm() {
  inventoryForm.reset();
  inventoryLowStock.value = '0';
  editingInventoryId = null;
  inventorySubmitBtn.textContent = t('Add product');
  inventoryCancelBtn.hidden = true;
}

// Start editing an existing product.
function startInventoryEdit(itemId) {
  const item = inventoryItems.find((product) => product.id === itemId);
  if (!item) {
    return;
  }

  editingInventoryId = itemId;
  inventoryName.value = item.name;
  inventoryQuantity.value = item.quantity;
  inventoryPrice.value = item.price;
  inventoryCostPrice.value = (item.costPrice === null || item.costPrice === undefined || Number.isNaN(Number(item.costPrice))) ? '' : item.costPrice;
  inventoryLowStock.value = item.lowStockLevel;
  inventoryNotes.value = item.notes || '';

  inventorySubmitBtn.textContent = t('Save changes');
  inventoryCancelBtn.hidden = false;
  inventoryName.focus();
}

// Delete a product after asking for confirmation.
function deleteInventoryItem(itemId) {
  const item = inventoryItems.find((product) => product.id === itemId);
  if (!item) {
    return;
  }

  const shouldDelete = window.confirm(t('Delete "{0}" from inventory?', item.name));
  if (!shouldDelete) {
    return;
  }

  inventoryItems = inventoryItems.filter((product) => product.id !== itemId);
  if (editingInventoryId === itemId) {
    resetInventoryForm();
  }
  saveInventory();
  renderInventory();
}

// Add a new product or save changes to an existing one.
inventoryForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const name = inventoryName.value.trim();
  const quantity = Number(inventoryQuantity.value);
  const price = Number(inventoryPrice.value);
  const costPrice = Number(inventoryCostPrice.value);
  const lowStockLevel = Number(inventoryLowStock.value);
  const notes = inventoryNotes.value.trim();

  if (name === '' || !Number.isInteger(quantity) || quantity < 0 ||
      !Number.isFinite(price) || price < 0 ||
      !Number.isFinite(costPrice) || costPrice < 0 ||
      !Number.isInteger(lowStockLevel) || lowStockLevel < 0) {
    inventoryWarning.textContent = t('Please enter a valid product name, whole-number quantity and non-negative prices.');
    inventoryWarning.hidden = false;
    return;
  }
  inventoryWarning.hidden = true;

  const productData = {
    name,
    quantity,
    price,
    costPrice,
    lowStockLevel,
    notes
  };

  if (editingInventoryId) {
    inventoryItems = inventoryItems.map((item) => {
      if (item.id === editingInventoryId) {
        return { ...item, ...productData };
      }
      return item;
    });
  } else {
    inventoryItems.push({
      id: String(Date.now()) + '-' + Math.random().toString(16).slice(2),
      ...productData
    });
  }

  saveInventory();
  renderInventory();
  resetInventoryForm();
  inventoryName.focus();
});

// Cancel editing and clear the form.
inventoryCancelBtn.addEventListener('click', () => {
  resetInventoryForm();
  inventoryName.focus();
});

// Update the list as you type in the search box.
inventorySearch.addEventListener('input', () => {
  renderInventory();
});

function updateStockPurchaseProductOptions() {
  const previousValue = stockPurchaseProduct.value;
  stockPurchaseProduct.innerHTML = '';
  inventoryItems.forEach((item) => {
    const option = document.createElement('option');
    option.value = item.id;
    option.textContent = item.name;
    stockPurchaseProduct.appendChild(option);
  });
  if (previousValue && inventoryItems.some((item) => String(item.id) === previousValue)) {
    stockPurchaseProduct.value = previousValue;
  }
  stockPurchaseProduct.disabled = inventoryItems.length === 0;
  if (inventoryItems.length === 0) {
    const option = document.createElement('option');
    option.value = '';
    option.textContent = t('No products available (add products in Inventory first)');
    stockPurchaseProduct.appendChild(option);
  }
}

function updateStockPurchaseTotal() {
  const quantity = Number(stockPurchaseQuantity.value);
  const unitCost = Number(stockPurchaseUnitCost.value);
  const total = quantity > 0 && unitCost >= 0
    ? quantity * Math.round(unitCost * 100) / 100
    : 0;
  stockPurchaseTotal.value = formatMoney(total);
}

function saveStockPurchases() {
  localStorage.setItem(STOCK_PURCHASES_STORAGE_KEY, JSON.stringify(stockPurchases));
}

function loadStockPurchases() {
  const saved = localStorage.getItem(STOCK_PURCHASES_STORAGE_KEY);
  if (saved) {
    try {
      stockPurchases = JSON.parse(saved);
      if (!Array.isArray(stockPurchases)) {
        stockPurchases = [];
      }
    } catch (error) {
      stockPurchases = [];
    }
  } else {
    stockPurchases = [];
  }
  renderStockPurchases();
}

function getStockPurchasePayments(purchase) {
  return Array.isArray(purchase.payments) ? purchase.payments : [];
}

function getStockPurchasePaidTotal(purchase, excludedPaymentId) {
  return getStockPurchasePayments(purchase).reduce((sum, payment) => {
    if (excludedPaymentId !== null && excludedPaymentId !== undefined &&
        String(payment.id) === String(excludedPaymentId)) {
      return sum;
    }
    const amount = Number(payment.amount);
    return Number.isFinite(amount) && amount > 0
      ? sum + Math.round(amount * 100) / 100
      : sum;
  }, 0);
}

function setStockPurchasePaymentFormState(form, purchase, payment) {
  const amountInput = form.elements.namedItem('amount');
  const dateInput = form.elements.namedItem('date');
  const methodSelect = form.elements.namedItem('method');
  const outstanding = Math.max(0, Math.round(Number(purchase.totalCost) * 100) / 100 -
    getStockPurchasePaidTotal(purchase, payment ? payment.id : null));
  form.dataset.paymentId = payment ? String(payment.id) : '';
  amountInput.max = outstanding.toFixed(2);
  amountInput.value = payment ? Number(payment.amount).toFixed(2) : '';
  dateInput.value = payment ? payment.date : getTodayDateString();
  methodSelect.value = payment ? payment.paymentMethod : 'cash';
  const noBalance = !payment && outstanding <= 0;
  amountInput.disabled = noBalance;
  dateInput.disabled = noBalance;
  methodSelect.disabled = noBalance;
  form.querySelector('[type="submit"]').disabled = noBalance;
  form.querySelector('.purchase-payment-note').textContent = t(
    'Remaining amount to pay: {0}', formatMoney(outstanding)
  );
  form.querySelector('.purchase-payment-warning').hidden = true;
  form.querySelector('h4').textContent = payment ? t('Edit payment') : t('Record purchase payment');
  form.querySelector('.purchase-payment-submit').textContent = payment ? t('Save payment') : t('Record payment');
  form.querySelector('.purchase-payment-cancel').hidden = !payment;
}

function recordStockPurchasePayment(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const purchase = stockPurchases.find((item) => String(item.id) === form.dataset.purchaseId);
  if (!purchase) {
    return;
  }

  const currentId = form.dataset.paymentId;
  const existing = currentId
    ? getStockPurchasePayments(purchase).find((payment) => String(payment.id) === currentId)
    : null;
  const amount = Number(form.elements.namedItem('amount').value);
  const amountCents = Math.round(amount * 100);
  const otherPaidCents = Math.round(getStockPurchasePaidTotal(purchase, existing ? existing.id : null) * 100);
  const totalCents = Math.round(Number(purchase.totalCost) * 100);
  const date = form.elements.namedItem('date').value;
  const method = form.elements.namedItem('method').value;
  const warning = form.querySelector('.purchase-payment-warning');
  warning.hidden = true;

  if (!date || !method || !Number.isFinite(amount) || amountCents <= 0) {
    warning.textContent = t('Please enter a valid payment date, amount, and method.');
    warning.hidden = false;
    return;
  }
  if (otherPaidCents + amountCents > totalCents) {
    warning.textContent = t('Payment cannot exceed the remaining balance.');
    warning.hidden = false;
    return;
  }

  const updatedPayment = {
    id: existing ? existing.id : `purchase-payment-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    date,
    amount: amountCents / 100,
    paymentMethod: method
  };
  purchase.payments = existing
    ? getStockPurchasePayments(purchase).map((payment) => payment.id === existing.id ? updatedPayment : payment)
    : [...getStockPurchasePayments(purchase), updatedPayment];
  saveStockPurchases();
  renderStockPurchases();
  renderCashbook();
}

function deleteStockPurchasePayment(purchaseId, paymentId) {
  const purchase = stockPurchases.find((item) => String(item.id) === String(purchaseId));
  if (!purchase) {
    return;
  }
  const payment = getStockPurchasePayments(purchase)
    .find((item) => String(item.id) === String(paymentId));
  if (!payment || !window.confirm(t('Delete this stock purchase payment of {0}?', formatMoney(payment.amount)))) {
    return;
  }
  purchase.payments = getStockPurchasePayments(purchase).filter((item) => item.id !== payment.id);
  saveStockPurchases();
  renderStockPurchases();
  renderCashbook();
}

function renderStockPurchases() {
  if (!stockPurchaseList || !stockPurchaseEmpty) {
    return;
  }
  stockPurchaseList.innerHTML = '';
  stockPurchaseEmpty.style.display = stockPurchases.length ? 'none' : 'block';

  stockPurchases.slice().reverse().forEach((purchase) => {
    const item = document.createElement('li');
    item.className = 'record-item';
    item.dataset.purchaseId = String(purchase.id);
    const title = document.createElement('h3');
    title.className = 'record-title';
    title.textContent = `${purchase.productName} — ${purchase.date}`;
    item.appendChild(title);

    const details = document.createElement('div');
    details.className = 'record-details';
    [
      t('Quantity added: {0}', purchase.quantity),
      t('Purchase cost per item: {0}', formatMoney(purchase.unitCost)),
      t('Total purchase cost: {0}', formatMoney(purchase.totalCost)),
      t('Paid so far: {0}', formatMoney(getStockPurchasePaidTotal(purchase))),
      t('Still to pay: {0}', formatMoney(Math.max(0, Number(purchase.totalCost) - getStockPurchasePaidTotal(purchase))))
    ].forEach((text) => {
      const line = document.createElement('div');
      line.textContent = text;
      details.appendChild(line);
    });

    const paymentDetails = document.createElement('details');
    paymentDetails.className = 'sale-payment-details';
    const summary = document.createElement('summary');
    summary.textContent = t('Manage purchase payments ({0})', getStockPurchasePayments(purchase).length);
    paymentDetails.appendChild(summary);
    const paymentList = document.createElement('ul');
    paymentList.className = 'sale-payment-list';
    getStockPurchasePayments(purchase).forEach((payment) => {
      const line = document.createElement('li');
      line.className = 'sale-payment-item';
      const text = document.createElement('span');
      text.textContent = t('Payment of {0} paid on {1} via {2}',
        formatMoney(payment.amount), payment.date, getPaymentMethodLabel(payment.paymentMethod));
      line.appendChild(text);
      const actions = document.createElement('div');
      actions.className = 'record-actions';
      const edit = document.createElement('button');
      edit.type = 'button';
      edit.className = 'small-btn';
      edit.textContent = t('Edit');
      edit.addEventListener('click', () => setStockPurchasePaymentFormState(form, purchase, payment));
      const remove = document.createElement('button');
      remove.type = 'button';
      remove.className = 'small-btn danger';
      remove.textContent = t('Delete');
      remove.addEventListener('click', () => deleteStockPurchasePayment(purchase.id, payment.id));
      actions.appendChild(edit);
      actions.appendChild(remove);
      line.appendChild(actions);
      paymentList.appendChild(line);
    });
    if (getStockPurchasePayments(purchase).length === 0) {
      const empty = document.createElement('li');
      empty.textContent = t('No payments recorded yet.');
      paymentList.appendChild(empty);
    }
    paymentDetails.appendChild(paymentList);

    const form = document.createElement('form');
    form.className = 'purchase-payment-form card-form';
    form.dataset.purchaseId = String(purchase.id);
    form.addEventListener('submit', recordStockPurchasePayment);
    const heading = document.createElement('h4');
    heading.textContent = t('Record purchase payment');
    form.appendChild(heading);
    const fields = document.createElement('div');
    fields.className = 'form-grid';
    const dateField = document.createElement('div');
    dateField.className = 'form-field';
    const dateLabel = document.createElement('label');
    dateLabel.textContent = t('Payment date');
    const dateInput = document.createElement('input');
    dateInput.type = 'date';
    dateInput.name = 'date';
    dateInput.required = true;
    dateField.appendChild(dateLabel);
    dateField.appendChild(dateInput);
    const amountField = document.createElement('div');
    amountField.className = 'form-field';
    const amountLabel = document.createElement('label');
    amountLabel.textContent = t('Payment amount (TZS)');
    const amountInput = document.createElement('input');
    amountInput.type = 'number';
    amountInput.name = 'amount';
    amountInput.min = '0.01';
    amountInput.step = '0.01';
    amountInput.required = true;
    amountField.appendChild(amountLabel);
    amountField.appendChild(amountInput);
    const methodField = document.createElement('div');
    methodField.className = 'form-field';
    const methodLabel = document.createElement('label');
    methodLabel.textContent = t('Payment method');
    const methodSelect = document.createElement('select');
    methodSelect.name = 'method';
    [['cash', t('Cash')], ['mobile money', t('Mobile money')], ['card', t('Card')], ['bank', t('Bank')]]
      .forEach(([value, labelText]) => {
        const option = document.createElement('option');
        option.value = value;
        option.textContent = labelText;
        methodSelect.appendChild(option);
      });
    methodLabel.appendChild(methodSelect);
    methodField.appendChild(methodLabel);
    fields.appendChild(dateField);
    fields.appendChild(amountField);
    fields.appendChild(methodField);
    form.appendChild(fields);
    const note = document.createElement('p');
    note.className = 'info-note purchase-payment-note';
    form.appendChild(note);
    const warning = document.createElement('p');
    warning.className = 'warning-message purchase-payment-warning';
    warning.hidden = true;
    form.appendChild(warning);
    const actions = document.createElement('div');
    actions.className = 'form-actions';
    const submit = document.createElement('button');
    submit.type = 'submit';
    submit.className = 'purchase-payment-submit';
    actions.appendChild(submit);
    const cancel = document.createElement('button');
    cancel.type = 'button';
    cancel.className = 'secondary-btn purchase-payment-cancel';
    cancel.textContent = t('Cancel payment edit');
    cancel.hidden = true;
    cancel.addEventListener('click', () => setStockPurchasePaymentFormState(form, purchase, null));
    actions.appendChild(cancel);
    form.appendChild(actions);
    setStockPurchasePaymentFormState(form, purchase, null);
    paymentDetails.appendChild(form);
    details.appendChild(paymentDetails);
    item.appendChild(details);
    stockPurchaseList.appendChild(item);
  });
}

stockPurchaseForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const product = inventoryItems.find((item) => String(item.id) === stockPurchaseProduct.value);
  const quantity = Number(stockPurchaseQuantity.value);
  const unitCost = Number(stockPurchaseUnitCost.value);
  const paidNow = Number(stockPurchasePaidNow.value);
  const date = stockPurchaseDate.value;
  const unitCostCents = Math.round(unitCost * 100);
  const totalCents = quantity * unitCostCents;
  const paidCents = Math.round(paidNow * 100);
  stockPurchaseWarning.hidden = true;
  if (!product || !date || !Number.isInteger(quantity) || quantity <= 0 ||
      !Number.isFinite(unitCost) || unitCost < 0 ||
      !Number.isFinite(paidNow) || paidNow < 0) {
    stockPurchaseWarning.textContent = t('Please enter a valid product, date, quantity, and cost.');
    stockPurchaseWarning.hidden = false;
    return;
  }
  if (paidCents > totalCents) {
    stockPurchaseWarning.textContent = t('Amount paid cannot exceed the total purchase cost.');
    stockPurchaseWarning.hidden = false;
    return;
  }

  const previousQuantity = Number(product.quantity);
  const nextQuantity = previousQuantity + quantity;
  const oldCost = Number(product.costPrice);
  const hasKnownOldCost = product.costPrice !== null && product.costPrice !== undefined &&
    product.costPrice !== '' && Number.isFinite(oldCost);
  const weightedCost = hasKnownOldCost && nextQuantity > 0
    ? Math.round(((oldCost * previousQuantity + (unitCostCents / 100) * quantity) / nextQuantity) * 100) / 100
    : product.costPrice;
  inventoryItems = inventoryItems.map((item) => item.id === product.id
    ? { ...item, quantity: nextQuantity, costPrice: weightedCost }
    : item);
  const purchase = {
    id: `stock-purchase-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    date,
    productId: product.id,
    productName: product.name,
    quantity,
    unitCost: unitCostCents / 100,
    totalCost: totalCents / 100,
    payments: paidCents > 0 ? [{
      id: `purchase-payment-${Date.now()}-${Math.random().toString(16).slice(2)}`,
      date,
      amount: paidCents / 100,
      paymentMethod: stockPurchasePaymentMethod.value
    }] : []
  };
  stockPurchases.push(purchase);
  saveInventory();
  saveStockPurchases();
  renderInventory();
  renderStockPurchases();
  renderCashbook();
  renderProfitTracker();
  stockPurchaseForm.reset();
  stockPurchaseDate.value = getTodayDateString();
  stockPurchasePaidNow.value = '0';
  stockPurchasePaymentMethod.value = 'cash';
  updateStockPurchaseTotal();
});

[stockPurchaseQuantity, stockPurchaseUnitCost].forEach((input) => {
  input.addEventListener('input', updateStockPurchaseTotal);
});

// -------------------------
// Sales (saved in this browser)
// -------------------------

const SALES_STORAGE_KEY = 'businessAssistantSales';

const salesForm = document.getElementById('salesForm');
const saleDate = document.getElementById('saleDate');
const saleProduct = document.getElementById('saleProduct');
const saleQuantity = document.getElementById('saleQuantity');
const salePrice = document.getElementById('salePrice');
const saleTotal = document.getElementById('saleTotal');
const salePaymentAmount = document.getElementById('salePaymentAmount');
const salePaymentDate = document.getElementById('salePaymentDate');
const salePaymentMethod = document.getElementById('salePaymentMethod');
const saleStockInfo = document.getElementById('saleStockInfo');
const saleWarning = document.getElementById('saleWarning');
const salesFilterProduct = document.getElementById('salesFilterProduct');
const salesFilterDate = document.getElementById('salesFilterDate');
const salesList = document.getElementById('salesList');
const salesEmpty = document.getElementById('salesEmpty');

let sales = [];

// Get today's date in YYYY-MM-DD format for the date input.
function getTodayDateString() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

// Load saved sales from this browser.
function loadSales() {
  const saved = localStorage.getItem(SALES_STORAGE_KEY);
  if (saved) {
    try {
      sales = JSON.parse(saved);
      if (!Array.isArray(sales)) {
        sales = [];
      }
    } catch (error) {
      sales = [];
    }
  } else {
    sales = [];
  }

  let migratedSales = false;
  sales = sales.map((sale) => {
    let updatedSale = sale;
    if (!Object.prototype.hasOwnProperty.call(sale, 'payments')) {
      migratedSales = true;
      updatedSale = { ...updatedSale, payments: [], paymentHistoryUnknown: true };
    } else if (!Array.isArray(sale.payments)) {
      migratedSales = true;
      updatedSale = { ...updatedSale, payments: [], paymentHistoryUnknown: true };
    } else if (sale.payments.some((payment) => payment.legacy)) {
      migratedSales = true;
      updatedSale = {
        ...updatedSale,
        payments: sale.payments.filter((payment) => !payment.legacy),
        paymentHistoryUnknown: true
      };
    }
    if (!Array.isArray(updatedSale.refunds)) {
      const oldRefundAmount = Number(updatedSale.refundAmount);
      const oldReturnQuantity = Number(updatedSale.returnedQuantity);
      const hasLegacyRefund = Number.isFinite(oldRefundAmount) && oldRefundAmount > 0;
      updatedSale = {
        ...updatedSale,
        refunds: hasLegacyRefund || (Number.isFinite(oldReturnQuantity) && oldReturnQuantity > 0)
          ? [{
            id: `legacy-refund-${updatedSale.id}`,
            date: updatedSale.refundDate || updatedSale.date,
            amount: hasLegacyRefund ? oldRefundAmount : 0,
            paymentMethod: updatedSale.refundPaymentMethod || 'not specified',
            returnedQuantity: Number.isFinite(oldReturnQuantity) ? oldReturnQuantity : 0,
            legacy: true
          }]
          : []
      };
      migratedSales = true;
    }
    return updatedSale;
  });
  if (migratedSales) {
    saveSales();
  }
  renderSales();
}

// Save sales to this browser.
function saveSales() {
  localStorage.setItem(SALES_STORAGE_KEY, JSON.stringify(sales));
}

function getSalePayments(sale) {
  return Array.isArray(sale.payments) ? sale.payments : [];
}

function getSaleRefunds(sale) {
  return Array.isArray(sale.refunds) ? sale.refunds : [];
}

function getSaleReturnedQuantity(sale, excludedRefundId) {
  return getSaleRefunds(sale).reduce((sum, refund) => {
    if (excludedRefundId !== null && excludedRefundId !== undefined &&
        String(refund.id) === String(excludedRefundId)) {
      return sum;
    }
    const quantity = Number(refund.returnedQuantity);
    return Number.isFinite(quantity) && quantity > 0 ? sum + quantity : sum;
  }, 0);
}

function getSalePaymentTotal(sale, excludedPaymentId) {
  const totalCents = getSalePayments(sale).reduce((sum, payment) => {
    if (excludedPaymentId !== null && excludedPaymentId !== undefined &&
        String(payment.id) === String(excludedPaymentId)) {
      return sum;
    }
    const amount = Number(payment.amount);
    return Number.isFinite(amount) && amount > 0 ? sum + Math.round(amount * 100) : sum;
  }, 0);
  return totalCents / 100;
}

function getSaleBalanceDue(sale) {
  return Math.max(0, Math.round(Number(sale.total) * 100) / 100 - getSalePaymentTotal(sale));
}

function getPaymentMethodLabel(method) {
  const labels = {
    cash: t('Cash'),
    'mobile money': t('Mobile money'),
    card: t('Card'),
    bank: t('Bank'),
    'not specified': t('Not specified')
  };
  return labels[String(method || '').toLowerCase()] || method || '';
}

// Show a warning message in the Sales form.
function showSaleWarning(message) {
  saleWarning.textContent = message;
  saleWarning.hidden = !message;
}

// Update the product dropdown using current inventory items.
function updateSalesProductOptions() {
  if (!saleProduct) {
    return;
  }

  const previousValue = saleProduct.value;
  saleProduct.innerHTML = '';

  if (inventoryItems.length === 0) {
    const option = document.createElement('option');
    option.value = '';
    option.textContent = t('No products available (add products in Inventory first)');
    saleProduct.appendChild(option);
    saleProduct.disabled = true;
    showSaleWarning('');
    updateSaleDetails();
    return;
  }

  saleProduct.disabled = false;

  const placeholder = document.createElement('option');
  placeholder.value = '';
  placeholder.textContent = t('Select a product');
  saleProduct.appendChild(placeholder);

  inventoryItems.forEach((item) => {
    const option = document.createElement('option');
    option.value = item.id;
    option.textContent = `${item.name} ${t('(In stock: {0})', item.quantity)}`;
    saleProduct.appendChild(option);
  });

  if (previousValue && inventoryItems.some((item) => item.id === previousValue)) {
    saleProduct.value = previousValue;
  }

  updateSaleDetails();
}

// Find the selected inventory product.
function getSelectedSaleProduct() {
  return inventoryItems.find((item) => item.id === saleProduct.value);
}

// Calculate and show the sale total and stock information.
function updateSaleDetails() {
  const product = getSelectedSaleProduct();
  const quantity = Number(saleQuantity.value);
  const price = Number(salePrice.value);

  if (Number.isInteger(quantity) && Number.isFinite(price) && quantity > 0 && price >= 0) {
    const totalCents = quantity * Math.round(price * 100);
    saleTotal.value = formatMoney(totalCents / 100);
    salePaymentAmount.value = (totalCents / 100).toFixed(2);
  } else {
    saleTotal.value = formatMoney(0);
    salePaymentAmount.value = '0.00';
  }

  if (!product) {
    saleStockInfo.textContent = t('Choose a product to see how many are currently in stock.');
    return;
  }

  saleStockInfo.textContent = t('Current stock for "{0}": {1}. Recording this sale can reduce that stock.', product.name, product.quantity);

  if (Number.isInteger(quantity) && quantity > Number(product.quantity)) {
    showSaleWarning(t('Not enough stock. You entered {0}, but only {1} are available. The sale cannot be recorded.', quantity, product.quantity));
  } else {
    showSaleWarning('');
  }
}

// Get sales that match the history filters.
function getFilteredSales() {
  const productFilter = salesFilterProduct.value.trim().toLowerCase();
  const dateFilter = salesFilterDate.value;

  return sales.filter((sale) => {
    const matchesProduct = productFilter === '' || String(sale.productName || '').toLowerCase().includes(productFilter);
    const matchesDate = dateFilter === '' || sale.date === dateFilter;
    return matchesProduct && matchesDate;
  });
}

function createSalePaymentField(container, sale, name, labelText, type, idPrefix) {
  const field = document.createElement('div');
  field.className = 'form-field';

  const input = document.createElement('input');
  input.type = type;
  input.id = `${idPrefix || 'sale-payment'}-${name}-${sale.id}`;
  input.name = name;

  const label = document.createElement('label');
  label.htmlFor = input.id;
  label.textContent = labelText;

  field.appendChild(label);
  field.appendChild(input);
  container.appendChild(field);
  return input;
}

function setSalePaymentFormState(form, sale, payment) {
  const amountInput = form.elements.namedItem('amount');
  const dateInput = form.elements.namedItem('date');
  const methodSelect = form.elements.namedItem('method');
  const otherPayments = getSalePaymentTotal(sale, payment ? payment.id : null);
  const maximum = Math.max(0, Math.round(Number(sale.total) * 100) / 100 - otherPayments);
  const hasPayment = Boolean(payment);

  form.dataset.paymentId = hasPayment ? String(payment.id) : '';
  amountInput.value = hasPayment ? Number(payment.amount).toFixed(2) : '';
  amountInput.max = maximum.toFixed(2);
  dateInput.value = hasPayment ? (payment.date || sale.date || getTodayDateString()) : getTodayDateString();
  methodSelect.value = hasPayment ? (payment.paymentMethod || 'not specified') : 'cash';

  const noBalance = !hasPayment && maximum <= 0;
  amountInput.disabled = noBalance;
  dateInput.disabled = noBalance;
  methodSelect.disabled = noBalance;
  form.querySelector('[type="submit"]').disabled = noBalance;
  form.querySelector('.payment-form-note').textContent = noBalance
    ? t('The sale is fully paid. Edit or remove an existing payment to correct it.')
    : sale.paymentHistoryUnknown
      ? t('Only payments recorded as verified are included here. Check any earlier payments before recording a new one.')
      : t('Enter an amount up to the balance due. To correct a payment, choose Edit beside it.');
  form.querySelector('.sale-payment-warning').hidden = true;
  form.querySelector('h4').textContent = hasPayment
    ? t('Edit payment')
    : t(getSalePayments(sale).length ? 'Record another payment' : 'Record payment');
  form.querySelector('.payment-form-submit').textContent = hasPayment ? t('Save payment') : t('Record payment');
  form.querySelector('.payment-form-cancel').hidden = !hasPayment;
}

function getSalePaymentFormStates() {
  return Array.from(salesList.querySelectorAll('.sale-payment-form, .sale-refund-form'))
    .map((form) => {
      const details = form.closest('.sale-payment-details');
      if (!details || !details.open) {
        return null;
      }
      const isRefundForm = form.classList.contains('sale-refund-form');
      return {
        saleId: form.dataset.saleId,
        type: isRefundForm ? 'refund' : 'payment',
        paymentId: form.dataset.paymentId,
        refundId: form.dataset.refundId,
        amount: form.elements.namedItem('amount').value,
        date: form.elements.namedItem('date').value,
        method: form.elements.namedItem('method').value,
        quantity: isRefundForm ? form.elements.namedItem('quantity').value : ''
      };
    })
    .filter(Boolean);
}

function restoreSalePaymentFormStates(formStates) {
  formStates.forEach((state) => {
    const sale = sales.find((item) => String(item.id) === state.saleId);
    const saleItem = Array.from(salesList.querySelectorAll('.record-item'))
      .find((item) => item.dataset.saleId === state.saleId);
    const form = saleItem && saleItem.querySelector(
      state.type === 'refund' ? '.sale-refund-form' : '.sale-payment-form'
    );
    if (!sale || !form) {
      return;
    }

    if (state.type === 'refund') {
      const refund = getSaleRefunds(sale)
        .find((item) => String(item.id) === state.refundId);
      setSaleRefundFormState(form, sale, refund || null);
      form.elements.namedItem('quantity').value = state.quantity;
    } else {
      const payment = getSalePayments(sale)
        .find((item) => String(item.id) === state.paymentId);
      setSalePaymentFormState(form, sale, payment || null);
    }
    form.elements.namedItem('amount').value = state.amount;
    form.elements.namedItem('date').value = state.date;
    form.elements.namedItem('method').value = state.method;
    form.closest('.sale-payment-details').open = true;
  });
}

function recordSalePayment(event) {
  event.preventDefault();

  const form = event.currentTarget;
  const sale = sales.find((item) => String(item.id) === form.dataset.saleId);
  if (!sale) {
    return;
  }

  const paymentId = form.dataset.paymentId;
  const existingPayment = paymentId ? getSalePayments(sale).find((payment) => String(payment.id) === paymentId) : null;
  const date = form.elements.namedItem('date').value;
  const amount = Number(form.elements.namedItem('amount').value);
  const method = form.elements.namedItem('method').value;
  const amountCents = Math.round(amount * 100);
  const otherPaidCents = Math.round(getSalePaymentTotal(sale, existingPayment ? existingPayment.id : null) * 100);
  const saleTotalCents = Math.round(Number(sale.total) * 100);
  const warning = form.querySelector('.sale-payment-warning');

  warning.hidden = true;
  if (!date || !Number.isFinite(amount) || !method) {
    warning.textContent = t('Please enter a valid payment date, amount, and method.');
    warning.hidden = false;
    return;
  }
  if (amountCents <= 0) {
    warning.textContent = t('Enter a payment greater than zero.');
    warning.hidden = false;
    return;
  }
  if (otherPaidCents + amountCents > saleTotalCents) {
    warning.textContent = t('Payment cannot exceed the remaining balance.');
    warning.hidden = false;
    return;
  }

  const updatedPayment = {
    id: existingPayment ? existingPayment.id : `payment-${String(Date.now())}-${Math.random().toString(16).slice(2)}`,
    date,
    amount: amountCents / 100,
    paymentMethod: method
  };

  if (existingPayment) {
    sale.payments = getSalePayments(sale).map((payment) => (
      payment.id === existingPayment.id ? updatedPayment : payment
    ));
  } else {
    sale.payments = [...getSalePayments(sale), updatedPayment];
  }

  saveSales();
  renderSales();
}

function deleteSalePayment(saleId, paymentId) {
  const sale = sales.find((item) => String(item.id) === String(saleId));
  if (!sale) {
    return;
  }

  const payment = getSalePayments(sale).find((item) => String(item.id) === String(paymentId));
  if (!payment || !window.confirm(t('Delete this sale payment of {0}?', formatMoney(payment.amount)))) {
    return;
  }

  sale.payments = getSalePayments(sale).filter((item) => item.id !== payment.id);
  saveSales();
  renderSales();
}

function renderSalePaymentControls(sale) {
  const payments = getSalePayments(sale);
  const paid = getSalePaymentTotal(sale);
  const balanceDue = getSaleBalanceDue(sale);
  const paymentHistoryUnknown = Boolean(sale.paymentHistoryUnknown);
  const status = paymentHistoryUnknown
    ? paid > 0 ? t('Partly paid; earlier history not verified') : t('Payment history not verified')
    : balanceDue === 0 ? t('Paid')
      : paid > 0 ? t('Partly paid') : t('Unpaid');

  const controls = document.createElement('div');
  controls.className = 'sale-payment-controls';

  const statusLine = document.createElement('p');
  statusLine.className = 'payment-status';
  statusLine.textContent = t(
    'Payment status: {0} | Received: {1} | Balance due: {2}',
    status, formatMoney(paid), paymentHistoryUnknown ? t('Not verified') : formatMoney(balanceDue)
  );
  controls.appendChild(statusLine);
  if (sale.paymentHistoryUnknown) {
    const verifyButton = document.createElement('button');
    verifyButton.type = 'button';
    verifyButton.className = 'small-btn';
    verifyButton.textContent = t('Confirm payment history is reviewed');
    verifyButton.addEventListener('click', () => {
      if (!window.confirm(t('Confirm that the payments listed here are the complete, verified payment history for this sale?'))) {
        return;
      }
      sale.paymentHistoryUnknown = false;
      saveSales();
      renderSales();
    });
    controls.appendChild(verifyButton);
  }

  const details = document.createElement('details');
  details.className = 'sale-payment-details';
  const summary = document.createElement('summary');
  summary.textContent = t('Manage payments ({0})', payments.length);
  details.appendChild(summary);

  const paymentList = document.createElement('ul');
  paymentList.className = 'sale-payment-list';
  if (payments.length === 0) {
    const empty = document.createElement('li');
    empty.textContent = t('No payments recorded yet.');
    paymentList.appendChild(empty);
  } else {
    payments.forEach((payment) => {
      const paymentItem = document.createElement('li');
      paymentItem.className = 'sale-payment-item';

      const paymentText = document.createElement('span');
      paymentText.textContent = t(
        'Payment of {0} received on {1} via {2}',
        formatMoney(payment.amount),
        payment.date || sale.date || '',
        getPaymentMethodLabel(payment.paymentMethod || 'not specified')
      );
      paymentItem.appendChild(paymentText);

      const actions = document.createElement('div');
      actions.className = 'record-actions';
      const editButton = document.createElement('button');
      editButton.type = 'button';
      editButton.className = 'small-btn';
      editButton.textContent = t('Edit');
      editButton.addEventListener('click', () => {
        setSalePaymentFormState(form, sale, payment);
        form.elements.namedItem('amount').focus();
      });

      const deleteButton = document.createElement('button');
      deleteButton.type = 'button';
      deleteButton.className = 'small-btn danger';
      deleteButton.textContent = t('Delete');
      deleteButton.addEventListener('click', () => deleteSalePayment(sale.id, payment.id));
      actions.appendChild(editButton);
      actions.appendChild(deleteButton);
      paymentItem.appendChild(actions);
      paymentList.appendChild(paymentItem);
    });
  }
  details.appendChild(paymentList);

  const form = document.createElement('form');
  form.className = 'sale-payment-form card-form';
  form.dataset.saleId = String(sale.id);
  form.addEventListener('submit', recordSalePayment);
  const formTitle = document.createElement('h4');
  formTitle.textContent = t(payments.length ? 'Record another payment' : 'Record payment');
  form.appendChild(formTitle);

  const fields = document.createElement('div');
  fields.className = 'form-grid';
  form.appendChild(fields);
  createSalePaymentField(fields, sale, 'date', t('Payment date'), 'date');
  const amountInput = createSalePaymentField(fields, sale, 'amount', t('Payment amount'), 'number');
  amountInput.min = '0.01';
  amountInput.step = '0.01';
  amountInput.required = true;

  const methodField = document.createElement('div');
  methodField.className = 'form-field';
  const methodSelect = document.createElement('select');
  methodSelect.name = 'method';
  methodSelect.required = true;
  [
    ['cash', t('Cash')],
    ['mobile money', t('Mobile money')],
    ['card', t('Card')],
    ['bank', t('Bank')],
    ['not specified', t('Not specified')]
  ].forEach(([value, labelText]) => {
    const option = document.createElement('option');
    option.value = value;
    option.textContent = labelText;
    methodSelect.appendChild(option);
  });
  const methodLabel = document.createElement('label');
  methodLabel.textContent = t('Payment method');
  methodLabel.appendChild(methodSelect);
  methodField.appendChild(methodLabel);
  fields.appendChild(methodField);

  const note = document.createElement('p');
  note.className = 'info-note payment-form-note';
  form.appendChild(note);
  const warning = document.createElement('p');
  warning.className = 'warning-message sale-payment-warning';
  warning.hidden = true;
  form.appendChild(warning);

  const actions = document.createElement('div');
  actions.className = 'form-actions';
  const submitButton = document.createElement('button');
  submitButton.type = 'submit';
  submitButton.className = 'payment-form-submit';
  actions.appendChild(submitButton);
  const cancelButton = document.createElement('button');
  cancelButton.type = 'button';
  cancelButton.className = 'secondary-btn payment-form-cancel';
  cancelButton.textContent = t('Cancel payment edit');
  cancelButton.hidden = true;
  cancelButton.addEventListener('click', () => setSalePaymentFormState(form, sale, null));
  actions.appendChild(cancelButton);
  form.appendChild(actions);
  setSalePaymentFormState(form, sale, null);
  details.appendChild(form);
  controls.appendChild(details);
  return controls;
}

function setSaleRefundFormState(form, sale, refund) {
  const amountInput = form.elements.namedItem('amount');
  const quantityInput = form.elements.namedItem('quantity');
  const dateInput = form.elements.namedItem('date');
  const methodSelect = form.elements.namedItem('method');
  const otherRefunds = getSaleRefunds(sale).reduce((sum, item) => {
    if (refund && String(item.id) === String(refund.id)) {
      return sum;
    }
    return sum + Math.max(0, Number(item.amount) || 0);
  }, 0);
  const otherReturnedQuantity = getSaleReturnedQuantity(sale, refund ? refund.id : null);
  const maxRefund = Math.max(0, Number(sale.total) - otherRefunds);
  const maxReturnedQuantity = Math.max(0, Number(sale.quantitySold) - otherReturnedQuantity);
  form.dataset.refundId = refund ? String(refund.id) : '';
  amountInput.value = refund ? Number(refund.amount).toFixed(2) : '';
  amountInput.max = maxRefund.toFixed(2);
  quantityInput.value = refund ? String(Number(refund.returnedQuantity) || 0) : '0';
  quantityInput.max = String(maxReturnedQuantity);
  dateInput.value = refund ? refund.date : getTodayDateString();
  methodSelect.value = refund ? refund.paymentMethod || 'cash' : 'cash';
  form.querySelector('h4').textContent = refund ? t('Edit return or refund') : t('Record return or refund');
  form.querySelector('.refund-form-note').textContent = t(
    'Only enter money actually refunded. Returned quantity is added back to Inventory and its saved sale cost is removed from profit.'
  );
  form.querySelector('.sale-refund-warning').hidden = true;
  form.querySelector('.refund-form-submit').textContent = refund ? t('Save changes') : t('Record return or refund');
  form.querySelector('.refund-form-cancel').hidden = !refund;
}

function recordSaleRefund(event) {
  event.preventDefault();
  const form = event.currentTarget;
  const sale = sales.find((item) => String(item.id) === form.dataset.saleId);
  if (!sale) {
    return;
  }
  const refundId = form.dataset.refundId;
  const existing = refundId
    ? getSaleRefunds(sale).find((refund) => String(refund.id) === refundId)
    : null;
  const date = form.elements.namedItem('date').value;
  const amount = Number(form.elements.namedItem('amount').value);
  const returnedQuantity = Number(form.elements.namedItem('quantity').value);
  const method = form.elements.namedItem('method').value;
  const warning = form.querySelector('.sale-refund-warning');
  const otherRefundAmount = getSaleRefunds(sale).reduce((sum, refund) => (
    existing && String(refund.id) === String(existing.id)
      ? sum
      : sum + Math.max(0, Number(refund.amount) || 0)
  ), 0);
  const otherReturnedQuantity = getSaleReturnedQuantity(sale, existing ? existing.id : null);
  const amountCents = Math.round(amount * 100);
  const saleTotalCents = Math.round(Number(sale.total) * 100);
  warning.hidden = true;

  if (!date || !Number.isFinite(amount) || amountCents < 0 ||
      !Number.isInteger(returnedQuantity) || returnedQuantity < 0 ||
      !method || (amountCents === 0 && returnedQuantity === 0)) {
    warning.textContent = t('Enter a refund amount or returned quantity, with a valid date and payment method.');
    warning.hidden = false;
    return;
  }
  if (Math.round(otherRefundAmount * 100) + amountCents > saleTotalCents) {
    warning.textContent = t('Refunds cannot exceed the sale total.');
    warning.hidden = false;
    return;
  }
  if (otherReturnedQuantity + returnedQuantity > Number(sale.quantitySold)) {
    warning.textContent = t('Returned quantity cannot exceed the quantity sold.');
    warning.hidden = false;
    return;
  }

  const previousReturnedQuantity = existing ? Number(existing.returnedQuantity) || 0 : 0;
  const stockChange = returnedQuantity - previousReturnedQuantity;
  const product = inventoryItems.find((item) => String(item.id) === String(sale.productId));
  if (stockChange !== 0 && !product) {
    warning.textContent = t('This product is no longer in Inventory, so its returned stock cannot be updated.');
    warning.hidden = false;
    return;
  }
  if (stockChange < 0 && Number(product.quantity) < Math.abs(stockChange)) {
    warning.textContent = t('There is not enough current stock to reduce the recorded return.');
    warning.hidden = false;
    return;
  }

  const updatedRefund = {
    id: existing ? existing.id : `refund-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    date,
    amount: amountCents / 100,
    paymentMethod: method,
    returnedQuantity
  };
  sale.refunds = existing
    ? getSaleRefunds(sale).map((refund) => refund.id === existing.id ? updatedRefund : refund)
    : [...getSaleRefunds(sale), updatedRefund];
  if (stockChange !== 0) {
    inventoryItems = inventoryItems.map((item) => item.id === product.id
      ? { ...item, quantity: Number(item.quantity) + stockChange }
      : item);
    saveInventory();
    renderInventory();
  }
  saveSales();
  renderSales();
  renderProfitTracker();
}

function deleteSaleRefund(saleId, refundId) {
  const sale = sales.find((item) => String(item.id) === String(saleId));
  if (!sale) {
    return;
  }
  const refund = getSaleRefunds(sale).find((item) => String(item.id) === String(refundId));
  if (!refund || !window.confirm(t('Delete this refund and reverse its returned stock?'))) {
    return;
  }
  const returnedQuantity = Number(refund.returnedQuantity) || 0;
  const product = inventoryItems.find((item) => String(item.id) === String(sale.productId));
  if (returnedQuantity > 0 && (!product || Number(product.quantity) < returnedQuantity)) {
    window.alert(t('There is not enough current stock to reverse this return. The refund was not deleted.'));
    return;
  }
  if (returnedQuantity > 0) {
    inventoryItems = inventoryItems.map((item) => item.id === product.id
      ? { ...item, quantity: Number(item.quantity) - returnedQuantity }
      : item);
    saveInventory();
    renderInventory();
  }
  sale.refunds = getSaleRefunds(sale).filter((item) => item.id !== refund.id);
  saveSales();
  renderSales();
  renderProfitTracker();
}

function renderSaleRefundControls(sale) {
  const refunds = getSaleRefunds(sale);
  const details = document.createElement('details');
  details.className = 'sale-payment-details';
  const summary = document.createElement('summary');
  summary.textContent = t('Manage returns/refunds ({0})', refunds.length);
  details.appendChild(summary);
  const list = document.createElement('ul');
  list.className = 'sale-payment-list';
  if (refunds.length === 0) {
    const empty = document.createElement('li');
    empty.textContent = t('No returns or refunds recorded.');
    list.appendChild(empty);
  }
  refunds.forEach((refund) => {
    const line = document.createElement('li');
    line.className = 'sale-payment-item';
    const text = document.createElement('span');
    text.textContent = t('Refund of {0} on {1}; quantity returned: {2}',
      formatMoney(refund.amount), refund.date || sale.date, Number(refund.returnedQuantity) || 0);
    line.appendChild(text);
    const actions = document.createElement('div');
    actions.className = 'record-actions';
    const edit = document.createElement('button');
    edit.type = 'button';
    edit.className = 'small-btn';
    edit.textContent = t('Edit');
    edit.addEventListener('click', () => setSaleRefundFormState(form, sale, refund));
    const remove = document.createElement('button');
    remove.type = 'button';
    remove.className = 'small-btn danger';
    remove.textContent = t('Delete');
    remove.addEventListener('click', () => deleteSaleRefund(sale.id, refund.id));
    actions.appendChild(edit);
    actions.appendChild(remove);
    line.appendChild(actions);
    list.appendChild(line);
  });
  details.appendChild(list);

  const form = document.createElement('form');
  form.className = 'sale-refund-form card-form';
  form.dataset.saleId = String(sale.id);
  form.addEventListener('submit', recordSaleRefund);
  const heading = document.createElement('h4');
  heading.textContent = t('Record return or refund');
  form.appendChild(heading);
  const fields = document.createElement('div');
  fields.className = 'form-grid';
  createSalePaymentField(fields, sale, 'date', t('Refund date'), 'date', 'sale-refund');
  const amountInput = createSalePaymentField(fields, sale, 'amount', t('Amount actually refunded (TZS)'), 'number', 'sale-refund');
  amountInput.min = '0';
  amountInput.step = '0.01';
  amountInput.required = true;
  const quantityInput = createSalePaymentField(fields, sale, 'quantity', t('Quantity returned to stock'), 'number', 'sale-refund');
  quantityInput.min = '0';
  quantityInput.step = '1';
  quantityInput.required = true;
  const methodField = document.createElement('div');
  methodField.className = 'form-field';
  const methodLabel = document.createElement('label');
  methodLabel.textContent = t('Refund method');
  const methodSelect = document.createElement('select');
  methodSelect.name = 'method';
  [['cash', t('Cash')], ['mobile money', t('Mobile money')], ['card', t('Card')], ['bank', t('Bank')]]
    .forEach(([value, labelText]) => {
      const option = document.createElement('option');
      option.value = value;
      option.textContent = labelText;
      methodSelect.appendChild(option);
    });
  methodLabel.appendChild(methodSelect);
  methodField.appendChild(methodLabel);
  fields.appendChild(methodField);
  form.appendChild(fields);
  const note = document.createElement('p');
  note.className = 'info-note refund-form-note';
  form.appendChild(note);
  const warning = document.createElement('p');
  warning.className = 'warning-message sale-refund-warning';
  warning.hidden = true;
  form.appendChild(warning);
  const actions = document.createElement('div');
  actions.className = 'form-actions';
  const submit = document.createElement('button');
  submit.type = 'submit';
  submit.className = 'refund-form-submit';
  actions.appendChild(submit);
  const cancel = document.createElement('button');
  cancel.type = 'button';
  cancel.className = 'secondary-btn refund-form-cancel';
  cancel.textContent = t('Cancel refund edit');
  cancel.hidden = true;
  cancel.addEventListener('click', () => setSaleRefundFormState(form, sale, null));
  actions.appendChild(cancel);
  form.appendChild(actions);
  setSaleRefundFormState(form, sale, null);
  details.appendChild(form);
  return details;
}

// Show sales history on the page.
function renderSales() {
  if (!salesList || !salesEmpty) {
    return;
  }

  const filteredSales = getFilteredSales();
  salesList.innerHTML = '';

  if (sales.length === 0) {
    salesEmpty.style.display = 'block';
    salesEmpty.textContent = t('No sales recorded yet.');
  } else if (filteredSales.length === 0) {
    salesEmpty.style.display = 'block';
    salesEmpty.textContent = t('No sales match your filters.');
  } else {
    salesEmpty.style.display = 'none';
  }

  filteredSales.slice().reverse().forEach((sale) => {
    const item = document.createElement('li');
    item.className = 'record-item';
    item.dataset.saleId = String(sale.id);

    const header = document.createElement('div');
    header.className = 'record-header';

    const title = document.createElement('h3');
    title.className = 'record-title';
    title.textContent = `${sale.productName} — ${sale.date}`;
    header.appendChild(title);

    const details = document.createElement('div');
    details.className = 'record-details';

    const quantityLine = document.createElement('div');
    quantityLine.textContent = t('Quantity sold: {0}', sale.quantitySold);

    const priceLine = document.createElement('div');
    priceLine.textContent = t('Selling price per item: {0}', formatMoney(sale.sellingPrice));

    const totalLine = document.createElement('div');
    totalLine.textContent = t('Sale total: {0}', formatMoney(sale.total));

    const stockChange = document.createElement('div');
    stockChange.className = 'stock-change-label';
    stockChange.textContent = t('Inventory change caused by this sale (stock reference): {0} → {1} (reduced by {2})', sale.previousStock, sale.newStock, sale.quantitySold);

    details.appendChild(quantityLine);
    details.appendChild(priceLine);
    details.appendChild(totalLine);
    details.appendChild(stockChange);

    item.appendChild(header);
    item.appendChild(details);
    salesList.appendChild(item);
  });

  if (typeof renderCashbook === 'function') {
    renderCashbook();
  }
}

// Record a sale, ask before reducing inventory, then update stock.
salesForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const product = getSelectedSaleProduct();
  const quantitySold = Number(saleQuantity.value);
  const sellingPrice = Number(salePrice.value);
  const date = saleDate.value;
  const paymentAmount = Number(salePaymentAmount.value);
  const paymentDate = date;
  const paymentMethod = salePaymentMethod.value;

  showSaleWarning('');

  if (!product) {
    showSaleWarning(t('Please select a product from your inventory before recording a sale.'));
    return;
  }

  if (!date || !Number.isInteger(quantitySold) || !Number.isFinite(sellingPrice) ||
      quantitySold <= 0 || sellingPrice < 0) {
    showSaleWarning(t('Enter a whole-number quantity and a price of zero or more.'));
    return;
  }
  if (!Number.isFinite(paymentAmount) || !paymentDate || !paymentMethod) {
    showSaleWarning(t('Please enter a valid payment date, amount, and method.'));
    return;
  }

  if (quantitySold > Number(product.quantity)) {
    showSaleWarning(t('Not enough stock. You entered {0}, but only {1} are available. The sale cannot be recorded.', quantitySold, product.quantity));
    return;
  }

  const previousStock = Number(product.quantity);
  const newStock = previousStock - quantitySold;
  const sellingPriceCents = Math.round(sellingPrice * 100);
  const totalCents = quantitySold * sellingPriceCents;
  const total = totalCents / 100;
  const paymentAmountCents = Math.round(paymentAmount * 100);
  const saleTotalCents = totalCents;
  const costPriceAtSale = product.costPrice !== null && product.costPrice !== undefined &&
    product.costPrice !== '' && Number.isFinite(Number(product.costPrice))
    ? Math.round(Number(product.costPrice) * 100) / 100
    : null;
  if (paymentAmountCents !== saleTotalCents) {
    showSaleWarning(t('Only fully paid sales can be recorded. Enter the full sale total as paid.'));
    return;
  }

  const shouldReduceStock = window.confirm(t(
    'Record this sale for "{0}"?\n\nQuantity sold: {1}\nThis will reduce inventory from {2} to {3}.\n\nClick OK to record the sale and reduce inventory, or Cancel to stop.',
    product.name, quantitySold, previousStock, newStock
  ));

  if (!shouldReduceStock) {
    showSaleWarning(t('Sale not recorded. Inventory was not changed.'));
    return;
  }

  sales.push({
    id: String(Date.now()) + '-' + Math.random().toString(16).slice(2),
    date,
    productId: product.id,
    productName: product.name,
    quantitySold,
    sellingPrice: sellingPriceCents / 100,
    total,
    costPriceAtSale,
    previousStock,
    newStock,
    refunds: [],
    payments: paymentAmountCents > 0 ? [{
      id: `payment-${String(Date.now())}-${Math.random().toString(16).slice(2)}`,
      date: paymentDate,
      amount: paymentAmountCents / 100,
      paymentMethod
    }] : []
  });

  // Reduce the product's inventory quantity because this sale was recorded.
  inventoryItems = inventoryItems.map((item) => {
    if (item.id === product.id) {
      return { ...item, quantity: newStock };
    }
    return item;
  });

  saveSales();
  saveInventory();
  renderInventory();
  renderSales();
  if (typeof renderProfitTracker === 'function') {
    renderProfitTracker();
  }
  renderDashboard();

  saleQuantity.value = '';
  salePrice.value = Number(product.price).toFixed(2);
  salePaymentAmount.value = '0';
  salePaymentDate.value = getTodayDateString();
  salePaymentMethod.value = 'cash';
  updateSaleDetails();
  showSaleWarning('');
});

// Update details when the selected product, quantity, or price changes.
saleProduct.addEventListener('change', () => {
  const product = getSelectedSaleProduct();
  if (product) {
    salePrice.value = Number(product.price).toFixed(2);
  } else {
    salePrice.value = '';
  }
  updateSaleDetails();
});

saleQuantity.addEventListener('input', updateSaleDetails);
salePrice.addEventListener('input', updateSaleDetails);
saleDate.addEventListener('change', () => {
  salePaymentDate.value = saleDate.value;
});

// Update the sales history when filters change.
salesFilterProduct.addEventListener('input', renderSales);
salesFilterDate.addEventListener('change', renderSales);

// -------------------------
// Profit Tracker (uses information you entered in Inventory and Sales)
// -------------------------

const profitFromDate = document.getElementById('profitFromDate');
const profitToDate = document.getElementById('profitToDate');
const profitGroupBy = document.getElementById('profitGroupBy');
const profitTotals = document.getElementById('profitTotals');
const profitChart = document.getElementById('profitChart');
const profitTableBody = document.getElementById('profitTableBody');
const profitEmpty = document.getElementById('profitEmpty');
const profitCashPosition = document.getElementById('profitCashPosition');

function formatMoney(value) {
  return `TZS ${Number(value).toLocaleString('en-TZ', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 2
  })}`;
}

function renderDashboard() {
  const totals = document.getElementById('dashboardTotals');
  const lowStockList = document.getElementById('dashboardLowStockList');
  const lowStockEmpty = document.getElementById('dashboardLowStockEmpty');
  const profitNote = document.getElementById('dashboardProfitNote');
  if (!totals || !lowStockList || !lowStockEmpty || !profitNote) {
    return;
  }

  const today = getTodayDateString();
  const todaySales = sales.filter((sale) => sale.date === today);
  const revenue = todaySales.reduce((sum, sale) => sum + Number(sale.total || 0), 0);
  let productCost = 0;
  let missingCostCount = 0;
  let refunds = 0;
  let returnedProductCost = 0;
  todaySales.forEach((sale) => {
    const costPrice = Number(sale.costPriceAtSale);
    const hasCost = sale.costPriceAtSale !== null && sale.costPriceAtSale !== undefined &&
      sale.costPriceAtSale !== '' && Number.isFinite(costPrice);
    if (hasCost) {
      productCost += costPrice * Number(sale.quantitySold || 0);
    } else {
      missingCostCount += 1;
    }
    getSaleRefunds(sale).forEach((refund) => {
      if ((refund.date || sale.date) !== today) {
        return;
      }
      const amount = Number(refund.amount);
      const returnedQuantity = Number(refund.returnedQuantity);
      if (Number.isFinite(amount) && amount > 0) {
        refunds += amount;
      }
      if (hasCost && Number.isFinite(returnedQuantity) && returnedQuantity > 0) {
        returnedProductCost += returnedQuantity * costPrice;
      }
    });
  });
  const expenses = getManualCashbookEntriesWithDuplicateFlags()
    .filter((entry) => !entry.possibleDuplicate && entry.type === 'out' &&
      entry.profitTreatment === 'operating' && entry.date === today)
    .reduce((sum, entry) => sum + Number(entry.amount || 0), 0);
  const allCashbookEntries = getAllCashbookEntriesWithBalance();
  const cashbookBalance = allCashbookEntries.length
    ? allCashbookEntries[allCashbookEntries.length - 1].runningBalance
    : Number(cashbookSettings.openingBalance || 0);
  const cards = [
    { title: t('Today’s sales'), value: formatMoney(revenue) },
    { title: t('Cashbook balance'), value: formatMoney(cashbookBalance) },
    { title: t('Estimated profit today'), value: formatMoney(revenue - refunds - productCost + returnedProductCost - expenses) }
  ];

  totals.innerHTML = '';
  cards.forEach((card) => {
    const cardElement = document.createElement('div');
    cardElement.className = 'total-card dashboard-card';
    const title = document.createElement('h3');
    title.textContent = card.title;
    const value = document.createElement('p');
    value.textContent = card.value;
    cardElement.appendChild(title);
    cardElement.appendChild(value);
    totals.appendChild(cardElement);
  });

  profitNote.textContent = missingCostCount > 0
    ? t('Unknown product costs mean today’s profit is incomplete.')
    : '';
  profitNote.hidden = missingCostCount === 0;

  const lowStockItems = inventoryItems.filter((item) =>
    Number(item.quantity) <= Number(item.lowStockLevel)
  );
  lowStockList.innerHTML = '';
  lowStockEmpty.hidden = lowStockItems.length > 0;
  lowStockItems.forEach((product) => {
    const item = document.createElement('li');
    item.className = 'record-item low-stock';
    const name = document.createElement('strong');
    name.textContent = product.name;
    const quantity = document.createElement('span');
    quantity.textContent = ` — ${t('Quantity in stock: {0}', product.quantity)}`;
    item.appendChild(name);
    item.appendChild(quantity);
    lowStockList.appendChild(item);
  });
}

function getSalesInProfitRange() {
  const from = profitFromDate.value;
  const to = profitToDate.value;

  return sales.filter((sale) => {
    if (!sale.date) {
      return false;
    }
    if (from && sale.date < from) {
      return false;
    }
    if (to && sale.date > to) {
      return false;
    }
    return true;
  }).sort((a, b) => {
    if (a.date === b.date) {
      return 0;
    }
    return a.date < b.date ? -1 : 1;
  });
}

function getProfitRowData(sale) {
  const quantity = Number(sale.quantitySold);
  const sellingPrice = Number(sale.sellingPrice);
  const revenue = Number(sale.total);
  const costPrice = Number(sale.costPriceAtSale);
  const hasCostPrice = sale.costPriceAtSale !== null && sale.costPriceAtSale !== undefined &&
    sale.costPriceAtSale !== '' && Number.isFinite(costPrice);
  const refundsInRange = getSaleRefunds(sale).reduce((totals, refund) => {
    if (!isWithinProfitRange(refund.date || sale.date)) {
      return totals;
    }
    const amount = Number(refund.amount);
    const returnedQuantity = Number(refund.returnedQuantity);
    if (Number.isFinite(amount) && amount > 0) {
      totals.refunds += amount;
    }
    if (Number.isFinite(returnedQuantity) && returnedQuantity > 0 && hasCostPrice) {
      totals.returnedProductCost += returnedQuantity * costPrice;
    }
    return totals;
  }, { refunds: 0, returnedProductCost: 0 });

  if (!hasCostPrice) {
    return {
      sale,
      quantity,
      sellingPrice,
      revenue,
      refunds: refundsInRange.refunds,
      productCost: null,
      returnedProductCost: 0,
      grossProfit: null,
      profitMargin: null,
      costKnown: false
    };
  }

  const productCost = costPrice * quantity;
  const netSales = revenue - refundsInRange.refunds;
  const grossProfit = netSales - productCost + refundsInRange.returnedProductCost;
  const profitMargin = netSales !== 0 ? (grossProfit / netSales) * 100 : null;

  return {
    sale,
    quantity,
    sellingPrice,
    revenue,
    refunds: refundsInRange.refunds,
    productCost,
    returnedProductCost: refundsInRange.returnedProductCost,
    grossProfit,
    profitMargin,
    costKnown: true
  };
}

function isWithinProfitRange(date) {
  if (!date) {
    return false;
  }
  const from = profitFromDate.value;
  const to = profitToDate.value;
  return (!from || date >= from) && (!to || date <= to);
}

function getProfitAdjustmentsInRange() {
  const adjustments = sales.reduce((totals, sale) => {
    const costPrice = Number(sale.costPriceAtSale);
    const hasCostPrice = sale.costPriceAtSale !== null && sale.costPriceAtSale !== undefined &&
      sale.costPriceAtSale !== '' && Number.isFinite(costPrice);
    getSaleRefunds(sale).forEach((refund) => {
      const amount = Number(refund.amount);
      const returnedQuantity = Number(refund.returnedQuantity);
      if (!isWithinProfitRange(refund.date || sale.date)) {
        return;
      }
      if (Number.isFinite(amount) && amount > 0) {
        totals.refunds += amount;
      }
      if (Number.isFinite(returnedQuantity) && returnedQuantity > 0) {
        if (hasCostPrice) {
          totals.returnedProductCost += returnedQuantity * costPrice;
        } else {
          totals.unknownReturnSaleIds.add(String(sale.id));
        }
      }
    });
    return totals;
  }, { refunds: 0, returnedProductCost: 0, unknownReturnSaleIds: new Set() });
  const manualEntries = getManualCashbookEntriesWithDuplicateFlags();
  const expenses = manualEntries.filter((entry) => (
    !entry.possibleDuplicate && entry.type === 'out' &&
    entry.profitTreatment === 'operating' && isWithinProfitRange(entry.date)
  ));
  const unclassifiedOutflows = manualEntries.filter((entry) => (
    !entry.possibleDuplicate && entry.type === 'out' &&
    (!entry.profitTreatment || entry.profitTreatment === 'unclassified') &&
    isWithinProfitRange(entry.date)
  ));
  return {
    refunds: adjustments.refunds,
    returnedProductCost: adjustments.returnedProductCost,
    unknownReturnSaleIds: adjustments.unknownReturnSaleIds,
    operatingExpenses: expenses.reduce((sum, entry) => sum + Number(entry.amount || 0), 0),
    unclassifiedOutflows: unclassifiedOutflows.reduce((sum, entry) => sum + Number(entry.amount || 0), 0),
    unclassifiedCount: unclassifiedOutflows.length
  };
}

function getWeekStartDateString(dateString) {
  const date = new Date(dateString + 'T00:00:00');
  const day = date.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  date.setDate(date.getDate() + diff);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const dayOfMonth = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${dayOfMonth}`;
}

function getProfitGroupKey(dateString, groupBy) {
  if (groupBy === 'month') {
    return dateString.slice(0, 7);
  }
  if (groupBy === 'week') {
    return t('Week of {0}', getWeekStartDateString(dateString));
  }
  return dateString;
}

function renderProfitTotals(rows, adjustments) {
  const totalRevenue = rows.reduce((sum, row) => sum + row.revenue, 0);
  const knownRows = rows.filter((row) => row.costKnown);
  const totalCost = knownRows.reduce((sum, row) => sum + row.productCost, 0);
  const missingCostSaleIds = new Set(rows.filter((row) => !row.costKnown).map((row) => String(row.sale.id)));
  adjustments.unknownReturnSaleIds.forEach((saleId) => missingCostSaleIds.add(saleId));
  const missingCostSales = missingCostSaleIds.size;
  const costOfGoodsSold = totalCost - adjustments.returnedProductCost;
  const grossProfit = totalRevenue - adjustments.refunds - costOfGoodsSold;
  const netProfit = grossProfit - adjustments.operatingExpenses;
  const profitSuffix = missingCostSales > 0 ? '*' : '';

  const cards = [
    { title: t('Sales revenue'), value: formatMoney(totalRevenue - adjustments.refunds) },
    { title: t('Product cost'), value: formatMoney(costOfGoodsSold) + profitSuffix },
    { title: t('Shop expenses'), value: formatMoney(adjustments.operatingExpenses) },
    { title: t('Estimated profit'), value: formatMoney(netProfit) + profitSuffix }
  ];

  profitTotals.innerHTML = '';
  cards.forEach((card) => {
    const cardEl = document.createElement('div');
    cardEl.className = 'total-card';

    const title = document.createElement('h4');
    title.textContent = card.title;

    const value = document.createElement('p');
    value.textContent = card.value;

    cardEl.appendChild(title);
    cardEl.appendChild(value);
    profitTotals.appendChild(cardEl);
  });

  if (missingCostSales > 0) {
    const note = document.createElement('p');
    note.className = 'info-note';
    note.textContent = t('* {0} sale(s) in this date range have no cost saved at the time of sale. Net profit includes only known product costs, so the shown profit is incomplete.', missingCostSales);
    profitTotals.appendChild(note);
  }
  if (adjustments.refunds > 0) {
    const note = document.createElement('p');
    note.className = 'info-note';
    note.textContent = t('Returns and refunds') + ': ' + formatMoney(adjustments.refunds);
    profitTotals.appendChild(note);
  }
  if (adjustments.unclassifiedCount > 0) {
    const note = document.createElement('p');
    note.className = 'info-note';
    note.textContent = t('{0} older Cashbook outflow(s) totaling {1} are unclassified and are not subtracted from profit. Edit each entry and choose its correct profit category.', adjustments.unclassifiedCount, formatMoney(adjustments.unclassifiedOutflows));
    profitTotals.appendChild(note);
  }
}

function renderProfitTable(rows) {
  profitTableBody.innerHTML = '';

  if (rows.length === 0) {
    profitEmpty.style.display = 'block';
    return;
  }

  profitEmpty.style.display = 'none';

  rows.forEach((row) => {
    const tr = document.createElement('tr');

    const cells = [
      row.sale.date,
      row.sale.productName,
      String(row.quantity),
      formatMoney(row.revenue),
      formatMoney(row.refunds),
      row.costKnown ? formatMoney(row.productCost) : t('Cost price not set'),
      row.costKnown ? formatMoney(row.returnedProductCost) : t('Cost price not set'),
      row.costKnown ? formatMoney(row.grossProfit) : t('Cost price not set'),
      row.costKnown ? (row.profitMargin === null ? t('N/A') : `${row.profitMargin.toFixed(2)}%`) : t('Cost price not set')
    ];

    cells.forEach((value) => {
      const td = document.createElement('td');
      td.textContent = value;
      tr.appendChild(td);
    });

    profitTableBody.appendChild(tr);
  });
}

function renderProfitChart(rows) {
  profitChart.innerHTML = '';

  const groups = new Map();
  const getGroup = (dateString) => {
    const key = getProfitGroupKey(dateString, profitGroupBy.value);
    if (!groups.has(key)) {
      groups.set(key, {
        label: key,
        revenue: 0,
        refunds: 0,
        productCost: 0,
        returnedProductCost: 0,
        operatingExpenses: 0,
        hasUnknownCost: false
      });
    }
    return groups.get(key);
  };

  rows.forEach((row) => {
    const group = getGroup(row.sale.date);
    group.revenue += row.revenue;
    if (row.costKnown) {
      group.productCost += row.productCost;
    } else {
      group.hasUnknownCost = true;
    }
  });
  sales.forEach((sale) => {
    getSaleRefunds(sale).forEach((refund) => {
      const date = refund.date || sale.date;
      const amount = Number(refund.amount);
      const returnedQuantity = Number(refund.returnedQuantity);
      if (!isWithinProfitRange(date)) {
        return;
      }
      const group = getGroup(date);
      if (Number.isFinite(amount) && amount > 0) {
        group.refunds += amount;
      }
      if (Number.isFinite(returnedQuantity) && returnedQuantity > 0) {
        const costPrice = Number(sale.costPriceAtSale);
        const hasCostPrice = sale.costPriceAtSale !== null && sale.costPriceAtSale !== undefined &&
          sale.costPriceAtSale !== '' && Number.isFinite(costPrice);
        if (hasCostPrice) {
          group.returnedProductCost += returnedQuantity * costPrice;
        } else {
          group.hasUnknownCost = true;
        }
      }
    });
  });
  getManualCashbookEntriesWithDuplicateFlags().forEach((entry) => {
    if (!entry.possibleDuplicate && entry.type === 'out' &&
        entry.profitTreatment === 'operating' && isWithinProfitRange(entry.date)) {
      getGroup(entry.date).operatingExpenses += Number(entry.amount || 0);
    }
  });

  if (groups.size === 0) {
    const message = document.createElement('p');
    message.className = 'empty-message';
    message.textContent = t('No sales, refunds, or shop expenses in this date range.');
    profitChart.appendChild(message);
    return;
  }

  const groupList = Array.from(groups.values());
  const allValues = [];
  groupList.forEach((group) => {
    allValues.push(Math.abs(group.revenue));
    allValues.push(Math.abs(group.revenue - group.refunds - group.productCost +
      group.returnedProductCost - group.operatingExpenses));
  });
  const maxValue = Math.max(...allValues, 0);

  const legend = document.createElement('div');
  legend.className = 'chart-legend';
  legend.innerHTML = `<span><span class="legend-swatch" style="background:#3b82f6;"></span>${t('Sales revenue')}</span>` +
    `<span><span class="legend-swatch" style="background:#16a34a;"></span>${t('Net profit (known costs)')}</span>`;
  profitChart.appendChild(legend);

  groupList.forEach((group) => {
    const netProfit = group.revenue - group.refunds - group.productCost +
      group.returnedProductCost - group.operatingExpenses;
    const groupEl = document.createElement('div');
    groupEl.className = 'chart-group';

    const label = document.createElement('div');
    label.className = 'chart-label';
    label.textContent = group.label;
    groupEl.appendChild(label);

    const revenueRow = document.createElement('div');
    revenueRow.className = 'chart-bar-row';
    const revenueWidth = maxValue > 0 ? (Math.abs(group.revenue) / maxValue) * 100 : 0;
    revenueRow.innerHTML = `<div class="chart-bar-name">${t('Sales revenue')}</div><div class="chart-bar-track"><div class="chart-bar revenue" style="width:${revenueWidth}%"></div></div><div class="chart-value">${formatMoney(group.revenue)}</div>`;
    groupEl.appendChild(revenueRow);

    const profitRow = document.createElement('div');
    profitRow.className = 'chart-bar-row';
    const profitClass = netProfit < 0 ? 'chart-bar profit negative' : 'chart-bar profit';
    const profitWidth = maxValue > 0 ? (Math.abs(netProfit) / maxValue) * 100 : 0;
    const profitValue = `${formatMoney(netProfit)}${group.hasUnknownCost ? '*' : ''}`;
    profitRow.innerHTML = `<div class="chart-bar-name">${t('Net profit')}</div><div class="chart-bar-track"><div class="${profitClass}" style="width:${profitWidth}%"></div></div><div class="chart-value">${profitValue}</div>`;
    groupEl.appendChild(profitRow);

    profitChart.appendChild(groupEl);
  });

  if (groupList.some((group) => group.hasUnknownCost)) {
    const note = document.createElement('p');
    note.className = 'info-note';
    note.textContent = t('* A group with a missing sale-time product cost shows net profit before that unknown cost.');
    profitChart.appendChild(note);
  }
}

function renderProfitTracker() {
  if (!profitTotals || !profitCashPosition) {
    return;
  }

  const rows = getSalesInProfitRange().map(getProfitRowData);
  const adjustments = getProfitAdjustmentsInRange();
  renderProfitTotals(rows, adjustments);
  const allCashbookRows = getAllCashbookEntriesWithBalance();
  const currentCashbookBalance = allCashbookRows.length
    ? allCashbookRows[allCashbookRows.length - 1].runningBalance
    : Number(cashbookSettings.openingBalance || 0);
  profitCashPosition.textContent = t(
    'Cashbook balance is separate from profit: {0}', formatMoney(currentCashbookBalance)
  );
}

profitFromDate.addEventListener('change', renderProfitTracker);
profitToDate.addEventListener('change', renderProfitTracker);

// -------------------------
// Cashbook (saved in this browser)
// -------------------------

const CASHBOOK_ENTRIES_KEY = 'businessAssistantCashbookEntries';
const CASHBOOK_SETTINGS_KEY = 'businessAssistantCashbookSettings';

const cashbookOpeningBalance = document.getElementById('cashbookOpeningBalance');
const saveOpeningBalanceBtn = document.getElementById('saveOpeningBalanceBtn');
const cashbookForm = document.getElementById('cashbookForm');
const cashbookFormTitle = document.getElementById('cashbookFormTitle');
const cashbookType = document.getElementById('cashbookType');
const cashbookDate = document.getElementById('cashbookDate');
const cashbookDescription = document.getElementById('cashbookDescription');
const cashbookCategory = document.getElementById('cashbookCategory');
const cashbookAmount = document.getElementById('cashbookAmount');
const cashbookWarning = document.getElementById('cashbookWarning');
const cashbookProfitTreatment = document.getElementById('cashbookProfitTreatment');
const cashbookPaymentMethod = document.getElementById('cashbookPaymentMethod');
const cashbookSubmitBtn = document.getElementById('cashbookSubmitBtn');
const cashbookCancelEditBtn = document.getElementById('cashbookCancelEditBtn');
const cashbookSearch = document.getElementById('cashbookSearch');
const cashbookFromDate = document.getElementById('cashbookFromDate');
const cashbookToDate = document.getElementById('cashbookToDate');
const cashbookFilterCategory = document.getElementById('cashbookFilterCategory');
const cashbookFilterPayment = document.getElementById('cashbookFilterPayment');
const cashbookTotals = document.getElementById('cashbookTotals');
const cashbookBalanceInfo = document.getElementById('cashbookBalanceInfo');
const cashbookTableBody = document.getElementById('cashbookTableBody');
const cashbookEmpty = document.getElementById('cashbookEmpty');

let cashbookEntries = [];
let cashbookSettings = { openingBalance: 0 };
let editingCashbookEntryId = null;

function formatCashbookAmount(value) {
  return formatMoney(value);
}

function loadCashbook() {
  const savedEntries = localStorage.getItem(CASHBOOK_ENTRIES_KEY);
  if (savedEntries) {
    try {
      cashbookEntries = JSON.parse(savedEntries);
      if (!Array.isArray(cashbookEntries)) {
        cashbookEntries = [];
      }
    } catch (error) {
      cashbookEntries = [];
    }
  } else {
    cashbookEntries = [];
  }

  const savedSettings = localStorage.getItem(CASHBOOK_SETTINGS_KEY);
  if (savedSettings) {
    try {
      const parsed = JSON.parse(savedSettings);
      const opening = Number(parsed && parsed.openingBalance);
      cashbookSettings = { openingBalance: Number.isNaN(opening) ? 0 : opening };
    } catch (error) {
      cashbookSettings = { openingBalance: 0 };
    }
  } else {
    cashbookSettings = { openingBalance: 0 };
  }

  if (cashbookOpeningBalance) {
    cashbookOpeningBalance.value = cashbookSettings.openingBalance === 0 ? '' : String(cashbookSettings.openingBalance);
  }
}

function saveCashbookEntries() {
  localStorage.setItem(CASHBOOK_ENTRIES_KEY, JSON.stringify(cashbookEntries));
}

function saveCashbookSettings() {
  localStorage.setItem(CASHBOOK_SETTINGS_KEY, JSON.stringify(cashbookSettings));
}

function getDerivedCashbookEntries() {
  const derived = [];

  sales.forEach((sale) => {
    getSalePayments(sale).forEach((payment) => {
      const amount = Number(payment.amount);
      if (payment.legacy || !Number.isFinite(amount) || amount <= 0) {
        return;
      }

      derived.push({
        id: `sale-payment-${sale.id}-${payment.id}`,
        date: payment.date || sale.date,
        description: payment.legacy
          ? t('Sale payment (assumed paid): {0}', sale.productName)
          : t('Sale payment: {0}', sale.productName),
        category: 'Sales',
        amount,
        paymentMethod: payment.paymentMethod || 'not specified',
        type: 'in',
        source: 'sale-payment',
        sourceSaleId: sale.id,
        sourcePaymentId: payment.id,
        legacy: Boolean(payment.legacy),
        editable: false,
        sortIndex: 0
      });
    });

    getSaleRefunds(sale).forEach((refund) => {
      const refundAmount = Number(refund.amount);
      if (Number.isFinite(refundAmount) && refundAmount > 0) {
        derived.push({
          id: `refund-${sale.id}-${refund.id}`,
          date: refund.date || sale.date,
          description: t('Refund: {0}', sale.productName),
          category: 'Refund',
          amount: refundAmount,
          paymentMethod: refund.paymentMethod || 'not specified',
          type: 'out',
          source: 'refund',
          sourceSaleId: sale.id,
          sourceRefundId: refund.id,
          editable: false,
          sortIndex: 1
        });
      }
    });
  });

  stockPurchases.forEach((purchase) => {
    getStockPurchasePayments(purchase).forEach((payment) => {
      const amount = Number(payment.amount);
      if (!Number.isFinite(amount) || amount <= 0) {
        return;
      }
      derived.push({
        id: `stock-purchase-payment-${purchase.id}-${payment.id}`,
        date: payment.date || purchase.date,
        description: t('Stock purchase payment: {0}', purchase.productName),
        category: 'Stock purchase',
        amount,
        paymentMethod: payment.paymentMethod || 'not specified',
        type: 'out',
        source: 'stock-purchase-payment',
        sourcePurchaseId: purchase.id,
        sourcePaymentId: payment.id,
        profitTreatment: 'stock',
        editable: false,
        sortIndex: 1
      });
    });
  });

  return derived;
}

function findMatchingDerivedCashbookEntry(entryData, derivedEntries) {
  const text = `${entryData.description} ${entryData.category}`.toLowerCase();
  let source = null;
  if (entryData.type === 'in' &&
      (/^(sale|sales|malipo ya mauzo|mauzo)\b/i.test(entryData.description) ||
       /^(sale|sales|mauzo)$/i.test(entryData.category))) {
    source = 'sale-payment';
  } else if (entryData.type === 'out' && /(refund|return|marejesho|rejesh)/i.test(text)) {
    source = 'refund';
  } else if (entryData.type === 'out' &&
      (entryData.profitTreatment === 'stock' || /(stock|inventory|stoku|ununuzi)/i.test(text))) {
    source = 'stock-purchase-payment';
  }
  if (!source) {
    return null;
  }

  const amountCents = Math.round(entryData.amount * 100);
  return derivedEntries.find((entry) => (
    entry.source === source &&
    entry.date === entryData.date &&
    Math.round(Number(entry.amount) * 100) === amountCents &&
    String(entry.paymentMethod || '').toLowerCase() === String(entryData.paymentMethod || '').toLowerCase()
  )) || null;
}

function getManualCashbookEntriesWithDuplicateFlags(derivedEntries) {
  const derived = derivedEntries || getDerivedCashbookEntries();
  return cashbookEntries.map((entry, index) => {
    const mappedEntry = {
      ...entry,
      id: entry.id,
      date: entry.date,
      description: entry.description,
      category: entry.category,
      amount: Number(entry.amount),
      paymentMethod: entry.paymentMethod,
      type: entry.type,
      profitTreatment: entry.profitTreatment || (entry.type === 'out' ? 'unclassified' : 'other'),
      source: 'manual',
      editable: true,
      sortIndex: 2,
      manualIndex: index
    };
    const match = entry.allowDuplicate ? null : findMatchingDerivedCashbookEntry(mappedEntry, derived);
    return {
      ...mappedEntry,
      possibleDuplicate: Boolean(match),
      duplicateSource: match ? match.source : ''
    };
  });
}

function getAllCashbookEntriesWithBalance() {
  const derived = getDerivedCashbookEntries();
  const manual = getManualCashbookEntriesWithDuplicateFlags(derived);
  const allEntries = [...derived, ...manual];
  allEntries.sort((a, b) => {
    if (a.date === b.date) {
      if (a.sortIndex === b.sortIndex) {
        return (a.manualIndex || 0) - (b.manualIndex || 0);
      }
      return a.sortIndex - b.sortIndex;
    }
    return a.date < b.date ? -1 : 1;
  });

  let runningBalance = Number(cashbookSettings.openingBalance || 0);
  return allEntries.map((entry) => {
    const signedAmount = entry.possibleDuplicate
      ? 0
      : entry.type === 'in' ? Number(entry.amount) : -Number(entry.amount);
    runningBalance += signedAmount;
    return { ...entry, signedAmount, runningBalance };
  });
}

function getFilteredCashbookEntries(entriesWithBalance) {
  const searchText = cashbookSearch.value.trim().toLowerCase();
  const from = cashbookFromDate.value;
  const to = cashbookToDate.value;
  const categoryFilter = cashbookFilterCategory.value.trim().toLowerCase();
  const paymentFilter = cashbookFilterPayment.value;

  return entriesWithBalance.filter((entry) => {
    if (searchText) {
      const haystack = `${entry.description} ${entry.category}`.toLowerCase();
      if (!haystack.includes(searchText)) {
        return false;
      }
    }
    if (from && entry.date < from) {
      return false;
    }
    if (to && entry.date > to) {
      return false;
    }
    if (categoryFilter && String(entry.category || '').toLowerCase().indexOf(categoryFilter) === -1) {
      return false;
    }
    if (paymentFilter) {
      const method = String(entry.paymentMethod || '').toLowerCase();
      if (paymentFilter === 'not specified') {
        if (method !== 'not specified' && method !== '—' && method !== '') {
          return false;
        }
      } else if (method !== paymentFilter) {
        return false;
      }
    }
    return true;
  });
}

function updateCashbookProfitTreatmentAvailability() {
  const isOutflow = cashbookType.value === 'out';
  const field = cashbookProfitTreatment.closest('.form-field');
  field.hidden = true;
  cashbookProfitTreatment.disabled = !isOutflow;
  if (!isOutflow) {
    cashbookProfitTreatment.value = 'other';
  } else if (!editingCashbookEntryId && cashbookProfitTreatment.value === 'other') {
    cashbookProfitTreatment.value = 'operating';
  }
}

function resetCashbookForm() {
  cashbookForm.reset();
  cashbookType.value = 'out';
  cashbookPaymentMethod.value = 'cash';
  cashbookDate.value = getTodayDateString();
  cashbookProfitTreatment.value = 'other';
  editingCashbookEntryId = null;
  updateCashbookProfitTreatmentAvailability();
  cashbookFormTitle.textContent = t('Add cashbook entry');
  cashbookSubmitBtn.textContent = t('Add entry');
  cashbookCancelEditBtn.hidden = true;
}

function getCashbookProfitTreatmentLabel(entry) {
  if (entry.possibleDuplicate) {
    return t('Possible duplicate (excluded from totals)');
  }
  if (entry.source === 'sale-payment') {
    return t('Cash receipt only (not profit)');
  }
  if (entry.source === 'refund') {
    return t('Refund (reduces profit)');
  }
  if (entry.source === 'stock-purchase-payment') {
    return t('Stock purchase (Cashbook only)');
  }
  if (entry.type !== 'out') {
    return t('Not included in profit');
  }
  const labels = {
    operating: 'Shop operating expense',
    stock: 'Stock purchase (Cashbook only)',
    other: 'Not included in profit',
    unclassified: 'Needs classification'
  };
  return t(labels[entry.profitTreatment] || 'Needs classification');
}

function renderCashbook() {
  if (!cashbookTableBody || !cashbookTotals || !cashbookEmpty) {
    return;
  }

  const allEntries = getAllCashbookEntriesWithBalance();
  const filteredEntries = getFilteredCashbookEntries(allEntries);

  const from = cashbookFromDate.value;
  const to = cashbookToDate.value;
  const totalsEntries = allEntries.filter((entry) => {
    if (from && entry.date < from) {
      return false;
    }
    if (to && entry.date > to) {
      return false;
    }
    return true;
  });

  const moneyReceived = totalsEntries.filter((entry) => entry.type === 'in' && !entry.possibleDuplicate)
    .reduce((sum, entry) => sum + Number(entry.amount), 0);
  const moneySpent = totalsEntries.filter((entry) => entry.type === 'out' && !entry.possibleDuplicate)
    .reduce((sum, entry) => sum + Number(entry.amount), 0);
  const difference = moneyReceived - moneySpent;

  cashbookTotals.innerHTML = '';
  [
    { title: t('Money received (selected date range)'), value: formatCashbookAmount(moneyReceived) },
    { title: t('Money spent (selected date range)'), value: formatCashbookAmount(moneySpent) },
    { title: t('Difference (selected date range)'), value: formatCashbookAmount(difference) }
  ].forEach((card) => {
    const cardEl = document.createElement('div');
    cardEl.className = 'total-card';
    const title = document.createElement('h4');
    title.textContent = card.title;
    const value = document.createElement('p');
    value.textContent = card.value;
    cardEl.appendChild(title);
    cardEl.appendChild(value);
    cashbookTotals.appendChild(cardEl);
  });

  const currentBalance = allEntries.length > 0 ? allEntries[allEntries.length - 1].runningBalance : Number(cashbookSettings.openingBalance || 0);
  cashbookBalanceInfo.textContent = t('Opening balance: {0} | Current balance (all entries): {1}. Totals above are for the selected date range.', formatCashbookAmount(cashbookSettings.openingBalance || 0), formatCashbookAmount(currentBalance));

  cashbookTableBody.innerHTML = '';
  if (filteredEntries.length === 0) {
    cashbookEmpty.style.display = 'block';
    cashbookEmpty.textContent = allEntries.length === 0 ? t('No cashbook entries yet.') : t('No entries match your filters.');
  } else {
    cashbookEmpty.style.display = 'none';
  }

  filteredEntries.forEach((entry) => {
    const tr = document.createElement('tr');
    if (entry.source === 'sale-payment' || entry.source === 'refund') {
      tr.dataset.saleId = String(entry.sourceSaleId);
      if (entry.source === 'sale-payment') {
        tr.dataset.paymentId = String(entry.sourcePaymentId);
      }
    }

    const sourceLabel = entry.possibleDuplicate
      ? t('Possible duplicate (excluded from totals)')
      : entry.source === 'sale-payment'
      ? (entry.legacy ? t('From sale (assumed paid)') : t('From sale payment'))
      : entry.source === 'refund' ? t('From refund (automatic)')
        : entry.source === 'stock-purchase-payment' ? t('From stock purchase payment') : t('Entered by you');
    const moneyIn = entry.type === 'in' ? formatCashbookAmount(entry.amount) : '';
    const moneyOut = entry.type === 'out' ? formatCashbookAmount(entry.amount) : '';
    const paymentMethod = getPaymentMethodLabel(entry.paymentMethod);
    const category = entry.source === 'sale-payment' || entry.source === 'refund' ||
      entry.source === 'stock-purchase-payment'
      ? t(entry.category)
      : entry.category || '';
    const cells = [
      entry.date || '',
      entry.description || '',
      category,
      paymentMethod,
      moneyIn,
      moneyOut,
      formatCashbookAmount(entry.runningBalance),
      sourceLabel
    ];

    cells.forEach((value) => {
      const td = document.createElement('td');
      td.textContent = value;
      tr.appendChild(td);
    });

    const actionsTd = document.createElement('td');
    if (entry.editable) {
      const editBtn = document.createElement('button');
      editBtn.type = 'button';
      editBtn.className = 'small-btn';
      editBtn.textContent = t('Edit');
      editBtn.addEventListener('click', () => startCashbookEdit(entry.id));

      const deleteBtn = document.createElement('button');
      deleteBtn.type = 'button';
      deleteBtn.className = 'small-btn danger';
      deleteBtn.textContent = t('Delete');
      deleteBtn.addEventListener('click', () => deleteCashbookEntry(entry.id));

      const actionsWrap = document.createElement('div');
      actionsWrap.className = 'table-actions';
      if (entry.possibleDuplicate) {
        const keepSeparateBtn = document.createElement('button');
        keepSeparateBtn.type = 'button';
        keepSeparateBtn.className = 'small-btn';
        keepSeparateBtn.textContent = t('Count as separate');
        keepSeparateBtn.addEventListener('click', () => confirmCashbookEntryAsSeparate(entry.id));
        actionsWrap.appendChild(keepSeparateBtn);
      }
      actionsWrap.appendChild(editBtn);
      actionsWrap.appendChild(deleteBtn);
      actionsTd.appendChild(actionsWrap);
    } else if (entry.source === 'sale-payment' || entry.source === 'refund') {
      const viewSaleButton = document.createElement('button');
      viewSaleButton.type = 'button';
      viewSaleButton.className = 'small-btn';
      viewSaleButton.textContent = t('View sale');
      viewSaleButton.addEventListener('click', () => {
        showSection('sales');
        let saleItem = Array.from(salesList.querySelectorAll('.record-item'))
          .find((item) => item.dataset.saleId === String(entry.sourceSaleId));
        if (!saleItem) {
          salesFilterProduct.value = '';
          salesFilterDate.value = '';
          renderSales();
          saleItem = Array.from(salesList.querySelectorAll('.record-item'))
            .find((item) => item.dataset.saleId === String(entry.sourceSaleId));
        }
        if (saleItem) {
          const paymentDetails = saleItem.querySelector('.sale-payment-details');
          if (paymentDetails) {
            paymentDetails.open = true;
          }
          const refundDetails = saleItem.querySelector('.sale-refund-form') &&
            saleItem.querySelector('.sale-refund-form').closest('details');
          if (entry.source === 'refund' && refundDetails) {
            refundDetails.open = true;
          }
          saleItem.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      });
      actionsTd.appendChild(viewSaleButton);
    } else if (entry.source === 'stock-purchase-payment') {
      const viewPurchaseButton = document.createElement('button');
      viewPurchaseButton.type = 'button';
      viewPurchaseButton.className = 'small-btn';
      viewPurchaseButton.textContent = t('View purchase');
      viewPurchaseButton.addEventListener('click', () => {
        showSection('inventory');
        const purchaseItem = Array.from(stockPurchaseList.querySelectorAll('.record-item'))
          .find((item) => item.dataset.purchaseId === String(entry.sourcePurchaseId));
        if (purchaseItem) {
          const purchaseDetails = purchaseItem.querySelector('details');
          if (purchaseDetails) {
            purchaseDetails.open = true;
          }
          purchaseItem.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      });
      actionsTd.appendChild(viewPurchaseButton);
    } else {
      actionsTd.textContent = '—';
    }

    tr.appendChild(actionsTd);
    cashbookTableBody.appendChild(tr);
  });

  if (typeof renderProfitTracker === 'function') {
    renderProfitTracker();
  }
  renderDashboard();
}

function confirmCashbookEntryAsSeparate(entryId) {
  const entry = cashbookEntries.find((item) => item.id === entryId);
  if (!entry || !window.confirm(t('Count this entry as separate money in addition to the linked record?'))) {
    return;
  }
  entry.allowDuplicate = true;
  saveCashbookEntries();
  renderCashbook();
}

function startCashbookEdit(entryId) {
  const entry = cashbookEntries.find((item) => item.id === entryId);
  if (!entry) {
    return;
  }

  editingCashbookEntryId = entryId;
  cashbookType.value = entry.type;
  cashbookDate.value = entry.date;
  cashbookDescription.value = entry.description;
  cashbookCategory.value = entry.category;
  cashbookAmount.value = entry.amount;
  cashbookProfitTreatment.value = entry.profitTreatment || 'unclassified';
  cashbookPaymentMethod.value = entry.paymentMethod;
  updateCashbookProfitTreatmentAvailability();
  cashbookFormTitle.textContent = t('Edit cashbook entry');
  cashbookSubmitBtn.textContent = t('Save changes');
  cashbookCancelEditBtn.hidden = false;
  cashbookDescription.focus();
}

function deleteCashbookEntry(entryId) {
  const entry = cashbookEntries.find((item) => item.id === entryId);
  if (!entry) {
    return;
  }

  const shouldDelete = window.confirm(t('Delete this cashbook entry?\n\n{0}', entry.description));
  if (!shouldDelete) {
    return;
  }

  cashbookEntries = cashbookEntries.filter((item) => item.id !== entryId);
  if (editingCashbookEntryId === entryId) {
    resetCashbookForm();
  }
  saveCashbookEntries();
  renderCashbook();
}

if (saveOpeningBalanceBtn) {
  saveOpeningBalanceBtn.addEventListener('click', () => {
    const value = Number(cashbookOpeningBalance.value);
    if (!Number.isFinite(value)) {
      cashbookWarning.textContent = t('Enter a valid opening balance.');
      cashbookWarning.hidden = false;
      return;
    }
    cashbookWarning.hidden = true;
    cashbookSettings.openingBalance = value;
    saveCashbookSettings();
    renderCashbook();
  });
}

if (cashbookForm) {
  cashbookForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const entryData = {
      type: cashbookType.value,
      date: cashbookDate.value,
      description: cashbookDescription.value.trim(),
      category: cashbookCategory.value.trim(),
      amount: Number(cashbookAmount.value),
      paymentMethod: cashbookPaymentMethod.value,
      profitTreatment: cashbookType.value === 'out' ? cashbookProfitTreatment.value : 'other'
    };

    if (!entryData.date || !entryData.description || !entryData.category ||
        !Number.isFinite(entryData.amount) || entryData.amount <= 0 || !entryData.paymentMethod) {
      cashbookWarning.textContent = t('Please enter a valid date, category, description, amount greater than zero, and payment method.');
      cashbookWarning.hidden = false;
      return;
    }
    cashbookWarning.hidden = true;

    const derivedEntries = getDerivedCashbookEntries();
    const duplicateMatch = findMatchingDerivedCashbookEntry(entryData, derivedEntries);
    if (duplicateMatch && !window.confirm(t(
      'A matching linked {0} is already in the Cashbook. Cancel to avoid counting it twice, or continue only if this is separate money.',
      duplicateMatch.source === 'sale-payment' ? t('sale payment')
        : duplicateMatch.source === 'refund' ? t('refund') : t('stock purchase payment')
    ))) {
      return;
    }
    entryData.allowDuplicate = Boolean(duplicateMatch);

    if (editingCashbookEntryId) {
      cashbookEntries = cashbookEntries.map((entry) => {
        if (entry.id === editingCashbookEntryId) {
          return { ...entry, ...entryData };
        }
        return entry;
      });
    } else {
      cashbookEntries.push({
        id: String(Date.now()) + '-' + Math.random().toString(16).slice(2),
        ...entryData
      });
    }

    saveCashbookEntries();
    resetCashbookForm();
    renderCashbook();
  });
}

if (cashbookCancelEditBtn) {
  cashbookCancelEditBtn.addEventListener('click', () => {
    resetCashbookForm();
  });
}

cashbookType.addEventListener('change', updateCashbookProfitTreatmentAvailability);
updateCashbookProfitTreatmentAvailability();

[cashbookSearch, cashbookFromDate, cashbookToDate, cashbookFilterCategory, cashbookFilterPayment].forEach((element) => {
  if (!element) {
    return;
  }
  const eventName = element.tagName === 'SELECT' || element.type === 'date' ? 'change' : 'input';
  element.addEventListener(eventName, renderCashbook);
  if (eventName === 'change') {
    element.addEventListener('input', renderCashbook);
  }
});

// -------------------------
// Backup and restore (saved in this browser)
// -------------------------

const downloadBackupBtn = document.getElementById('downloadBackupBtn');
const restoreBackupInput = document.getElementById('restoreBackupInput');
const restoreBackupBtn = document.getElementById('restoreBackupBtn');
const backupStatus = document.getElementById('backupStatus');

function setBackupStatus(message) {
  if (backupStatus) {
    backupStatus.textContent = message;
  }
}

function getAppBackupData() {
  const data = {};
  const keys = [STORAGE_KEY, INVENTORY_STORAGE_KEY, SALES_STORAGE_KEY];

  // Include any other app keys saved in this browser (for future features).
  for (let i = 0; i < localStorage.length; i += 1) {
    const key = localStorage.key(i);
    if (key && key.startsWith('businessAssistant') && key !== LANGUAGE_STORAGE_KEY && !keys.includes(key)) {
      keys.push(key);
    }
  }

  keys.forEach((key) => {
    const value = localStorage.getItem(key);
    if (value !== null) {
      data[key] = value;
    }
  });

  return {
    app: 'DukaSmart',
    backupVersion: 1,
    exportedAt: new Date().toISOString(),
    data
  };
}

function downloadBackup() {
  const backup = getAppBackupData();
  const json = JSON.stringify(backup, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const today = getTodayDateString();

  link.href = url;
  link.download = `dukasmart-backup-${today}.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);

  setBackupStatus(t('Backup downloaded. Keep this file somewhere safe on your device.'));
}

function restoreBackupFromFile() {
  const file = restoreBackupInput.files && restoreBackupInput.files[0];
  if (!file) {
    setBackupStatus(t('Please choose a backup file first.'));
    return;
  }

  const shouldRestore = window.confirm(t(
    'Restore data from this backup file?\n\nThis will replace the saved business data in this browser with the data from the backup file.\n\nClick OK to restore, or Cancel to keep your current data.'
  ));

  if (!shouldRestore) {
    setBackupStatus(t('Restore cancelled. Your current data was not changed.'));
    return;
  }

  const reader = new FileReader();
  reader.onload = () => {
    try {
      const backup = JSON.parse(String(reader.result || ''));
      if (!backup || typeof backup !== 'object' || !backup.data || typeof backup.data !== 'object') {
        setBackupStatus(t('This file does not look like a valid DukaSmart backup. No data was changed.'));
        return;
      }

      // Remove current app data in this browser, then restore from the backup.
      const keysToRemove = [];
      for (let i = 0; i < localStorage.length; i += 1) {
        const key = localStorage.key(i);
        if (key && key.startsWith('businessAssistant') && key !== LANGUAGE_STORAGE_KEY) {
          keysToRemove.push(key);
        }
      }
      keysToRemove.forEach((key) => localStorage.removeItem(key));

      Object.entries(backup.data).forEach(([key, value]) => {
        if (typeof key === 'string' && key.startsWith('businessAssistant') && key !== LANGUAGE_STORAGE_KEY) {
          localStorage.setItem(key, typeof value === 'string' ? value : JSON.stringify(value));
        }
      });

      loadTasks();
      loadInventory();
      loadSales();
      loadStockPurchases();
      if (typeof loadCashbook === 'function') {
        loadCashbook();
      }
      saleDate.value = getTodayDateString();
      salePaymentDate.value = getTodayDateString();
      stockPurchaseDate.value = getTodayDateString();
      if (cashbookDate) {
        cashbookDate.value = getTodayDateString();
      }
      if (typeof resetCashbookForm === 'function' && cashbookForm) {
        resetCashbookForm();
      }
      renderProfitTracker();
      if (typeof renderCashbook === 'function') {
        renderCashbook();
      }
      renderDashboard();
      if (inventoryForm) {
        resetInventoryForm();
      }
      if (salesForm) {
        showSaleWarning('');
        updateSaleDetails();
      }
      if (stockPurchaseForm) {
        stockPurchaseForm.reset();
        stockPurchaseDate.value = getTodayDateString();
        stockPurchasePaidNow.value = '0';
        updateStockPurchaseTotal();
      }
      restoreBackupInput.value = '';

      setBackupStatus(t('Backup restored. Your saved app data in this browser has been replaced with the backup data.'));
    } catch (error) {
      setBackupStatus(t('Could not read this backup file. Please choose a valid backup file. No data was changed.'));
    }
  };

  reader.onerror = () => {
    setBackupStatus(t('Could not read this file. No data was changed.'));
  };

  reader.readAsText(file);
}

if (downloadBackupBtn) {
  downloadBackupBtn.addEventListener('click', downloadBackup);
}

if (restoreBackupBtn) {
  restoreBackupBtn.addEventListener('click', restoreBackupFromFile);
}

// When the page opens, load any saved tasks, inventory, sales, and cashbook.
loadTasks();
loadInventory();
loadSales();
loadStockPurchases();
if (typeof loadCashbook === 'function') {
  loadCashbook();
}
saleDate.value = getTodayDateString();
salePaymentDate.value = getTodayDateString();
stockPurchaseDate.value = getTodayDateString();
if (cashbookDate) {
  cashbookDate.value = getTodayDateString();
}
if (typeof resetCashbookForm === 'function' && cashbookForm) {
  resetCashbookForm();
}
renderProfitTracker();
if (typeof renderCashbook === 'function') {
  renderCashbook();
}
renderDashboard();

const installAppBtn = document.getElementById('installAppBtn');
const installHelp = document.getElementById('installHelp');
let deferredInstallPrompt = null;
const isInstalledApp = window.matchMedia('(display-mode: standalone)').matches ||
  navigator.standalone === true;
const isMobileDevice = /android|iphone|ipad|ipod/i.test(navigator.userAgent) ||
  (navigator.maxTouchPoints > 1 && window.matchMedia('(max-width: 700px)').matches);

if (installAppBtn && installHelp) {
  installHelp.hidden = !isMobileDevice || isInstalledApp;

  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    deferredInstallPrompt = event;
    installAppBtn.hidden = false;
    installHelp.hidden = true;
  });

  installAppBtn.addEventListener('click', async () => {
    if (!deferredInstallPrompt) {
      return;
    }

    const installPrompt = deferredInstallPrompt;
    deferredInstallPrompt = null;
    await installPrompt.prompt();
    const choice = await installPrompt.userChoice;
    installAppBtn.hidden = true;
    installHelp.hidden = !isMobileDevice || choice.outcome === 'accepted';
  });

  window.addEventListener('appinstalled', () => {
    installAppBtn.hidden = true;
    installHelp.hidden = true;
  });
}

if ('serviceWorker' in navigator &&
    (location.protocol === 'https:' || location.hostname === 'localhost' ||
      location.hostname === '127.0.0.1')) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./service-worker.js').catch((error) => {
      console.error('DukaSmart offline setup failed:', error);
    });
  });
}
