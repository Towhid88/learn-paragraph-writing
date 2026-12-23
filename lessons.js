/* Revised models. Each line is one sentence in the order a reader encounters it. */
const LEVEL_MODELS = {
  "9|Early Rising": `
Early rising is a simple daily habit that can turn hurried mornings into a calm, productive start to the day.
Above all, waking up with the dawn can give people uninterrupted time to care for their physical health and attend to daily responsibilities.
Because the early hours are often free from heavy traffic, noise and urgent demands, individuals can begin their routines at a steady, unhurried pace.
For instance, older adults may enjoy refreshing walks in the cool morning air, workers can eat a proper breakfast before commuting, and students can review difficult lessons with a rested mind.
By combining gentle exercise with quiet preparation, an early start can improve energy and focus through the morning.
Beyond immediate productivity, this habit can also strengthen long-term discipline and mental well-being when paired with a healthy sleep schedule.
Since regular sleep helps regulate the body's internal clock, going to bed on time can make waking early feel energizing.
For example, someone who prepares tomorrow's tasks at night and sleeps early may feel less rushed, meet deadlines more reliably and maintain a balanced mood under pressure.
Over time, this steady rhythm can build self-control and reduce everyday stress.
Ultimately, early rising can support better health, sharper focus and a well-ordered life when it allows for enough sleep.
`,
  "9|Road Accidents in Bangladesh": `
Road accidents claim lives and disrupt livelihoods across Bangladesh.
Behind each serious collision lie hospital bills, lost earnings and the strain of a prolonged recovery.
Reckless driving is a major contributor to these accidents.
Excessive speed and reckless overtaking shorten the time available to respond to an unexpected manoeuvre.
A bus overtaking near a junction, for instance, can strike a vehicle turning across its path.
Hazardous street design further exposes pedestrians to traffic from which they have little protection.
Where pavements are blocked or crossings are poorly marked, pedestrians have to compete with moving traffic.
A child walking to school may have to step into moving traffic when the pavement abruptly ends.
Driver training and regular enforcement offer a practical route to safer driving.
Practical training develops sound judgement, while consistent checks reinforce accountability for dangerous behaviour.
At a crowded junction, a trained driver slows down before overtaking a vehicle that obstructs the view ahead.
Safer street design offers another way to prevent injuries.
Continuous pavements and clearly marked crossings separate pedestrians from traffic and provide safer places to cross.
Keeping a school crossing visible and free of parked vehicles makes it useful throughout the year.
Safer journeys depend on responsible driving and streets that protect everyone who uses them.
`,
  "9|Food Adulteration": `
Food adulteration threatens the health of consumers in Bangladesh.
The danger is often concealed in familiar products whose appearance gives buyers little reason for suspicion.
The lure of higher profits encourages dishonest traders to misrepresent the quality of their goods.
Replacing an expensive ingredient with a cheaper substitute increases the seller's margin at the consumer's expense.
Diluted milk sold at the price of pure milk leaves families paying for a quality they never receive.
Irregular inspections allow such practices to continue.
In poorly monitored markets, suspicious products remain on sale and reach more households.
A complaint about an unusual product achieves little if no inspector follows it up with a proper test.
Regular, fair inspections make deception less profitable.
Testing products and publishing verified findings allow authorities to act on evidence while protecting honest sellers.
Several complaints about the same product, for example, give an inspector a clear reason to arrange a test.
Better training for vendors helps prevent additional problems in food handling.
Knowledge of safe storage helps traders protect products from avoidable contamination.
A vendor who keeps perishable goods at the right temperature protects customers from avoidable harm.
Reliable oversight and informed trading practices help make the food on our plates safer.
`,
  "9|Load Shedding": `
Load shedding disrupts daily life across Bangladesh.
Frequent power outages disrupt students' study schedules, bring commercial activity to a standstill, and force families to endure sweltering evenings.
One major cause is the gap between electricity demand and available generation.
During periods of intense heat, the growing use of cooling appliances places additional pressure on the supply.
On a summer evening, demand from fans and air conditioners can exceed the power available.
Weaknesses in the local distribution network compound the shortage.
Overloaded equipment sometimes has to be taken out of service until the local demand falls.
A workshop may consequently lose hours of production even when power remains available elsewhere in the city.
More reliable generation and efficient electricity use can relieve pressure on the system.
Reducing avoidable consumption frees up part of the available supply for essential activities.
An office that switches off unused cooling equipment, for example, reduces demand during the busiest hours.
Utilities also need to reinforce distribution networks in areas where equipment is regularly overloaded.
Upgrading equipment and scheduling preventive maintenance reduce the risk of avoidable local interruptions.
An upgraded local substation, for instance, helps keep a busy workshop running during periods of high demand.
A dependable supply rests on adequate generation and a resilient distribution network.
`,
  "9|Traffic Jam in Dhaka": `
Traffic congestion makes travel in Dhaka exhausting and unpredictable.
At peak hours, queues spill across junctions, leaving commuters stranded well beyond their expected arrival times.
The concentration of schools, offices and markets along a handful of busy routes is a major cause.
When opening hours overlap, a surge of travellers competes for the same limited stretch of road.
A pupil heading to school and an office worker travelling along that route may both lose valuable time in the queue.
Disorderly stopping creates further delays at junctions, where several streams of traffic already compete for space.
A bus that stops in a moving lane forces following vehicles to brake or merge into neighbouring traffic.
Even after a blocked junction clears, the queue may take minutes to move through the surrounding streets.
Reliable public transport reduces the number of individual vehicles needed for daily journeys.
Frequent services and convenient interchanges make shared transport a practical alternative to individual vehicles.
A reliable connection between two bus routes, for instance, reduces the incentive to arrange a separate ride.
Clearly marked stopping areas help keep junctions open.
Designated bus stops give drivers space to collect passengers without blocking through traffic.
At a well-placed stop, passengers board safely while through traffic continues past.
Better transport services and orderly road use together make Dhaka's journeys more predictable.
`,
  "9|Dengue Fever": `
Dengue is a recurring public health concern in Bangladesh.
During outbreaks, crowded health facilities and missed school days reveal the burden on families and communities.
The accumulation of standing water provides breeding sites for Aedes mosquitoes.
Even small containers retain enough rainwater for mosquito larvae to develop when left undisturbed.
A discarded tyre behind a house becomes a breeding site when rainwater collects inside it.
Limited awareness of daytime biting leaves some residents insufficiently protected.
People who take precautions only at night overlook the hours when Aedes mosquitoes are often active.
A pupil waiting at a bus stop in the morning faces possible exposure before reaching the classroom.
Regular checks of homes and shared spaces reduce the number of breeding sites.
Emptying unused containers and covering water tanks remove places where mosquitoes lay eggs.
A weekly neighbourhood cleanup reaches containers in shared courtyards that individual households might overlook.
Practical education helps families protect themselves and seek care when needed.
Schools have an important role in explaining how suitable repellents and clothing that covers the skin help reduce bites.
A classroom briefing gives pupils practical advice to share with their families before the next school day.
Community prevention, informed protection and timely medical advice are important in tackling dengue.
`,
  "9|Water Pollution": `
Water pollution threatens the rivers and ponds that many communities in Bangladesh depend on.
Contaminated water damages aquatic life and deprives communities of sources on which fishing and daily activities depend.
Untreated industrial discharge is one major cause.
Wastewater released into a stream carries pollutants downstream, sometimes far beyond the factory that produced them.
Fishers working along a repeatedly polluted stretch of river may find their catches dwindling.
Household rubbish and wastewater also contaminate local waterways.
During heavy rain, blocked drains carry street rubbish and wastewater into ponds and canals.
A pond serving several households gradually becomes polluted when a nearby drain regularly empties into it.
Factories need effective wastewater treatment and regular monitoring.
Treating wastewater before discharge reduces the amount of harmful material entering the river.
An inspection can establish whether a factory's treatment facilities are working before its wastewater is released.
Reliable waste collection can keep household rubbish out of drains.
Accessible collection points give residents a practical alternative to dumping waste in streets and drains.
In a neighbourhood with reliable collection, heavy monsoon rain has less loose rubbish to carry into the local pond.
Protecting water requires action at industrial sources and dependable waste services in communities.
`,
  "9|Environment Pollution": `
Environmental pollution damages the air, water and soil on which daily life depends.
In crowded neighbourhoods, polluted air and clogged drains affect the journey to school as well as conditions at home.
Emissions from vehicles and industry are important sources of air pollution.
People who work beside busy roads breathe in exhaust fumes and dust for hours at a time.
Children walking past a congested junction may have to make their way through clouds of smoke each morning.
Poor waste management creates another source of pollution.
Rubbish discarded in the streets blocks drains, while burning it releases harmful smoke into the air.
After heavy rain, dirty water can stand outside nearby homes where a blocked drain prevents it from flowing away.
Cleaner transport and effective emission controls help improve air quality.
Reliable public transport reduces the need for individual journeys, while vehicle maintenance helps limit exhaust emissions.
A well-maintained bus carrying many passengers uses road space more efficiently than the separate vehicles it replaces.
Regular waste collection prevents rubbish from accumulating in streets and drains.
Accessible disposal points make it easier for households to keep waste out of public spaces.
A school cleanup has a more lasting effect when municipal services remove the collected rubbish afterwards.
Healthier surroundings depend on practical public services and responsible everyday habits.
`,
  "9|Global Warming": `
Global warming is the long term rise in Earth's average temperature.
More intense heat and rising sea levels bring its consequences directly to communities in Bangladesh.
Burning fossil fuels is a major cause of warming.
Burning coal, oil and gas releases greenhouse gases that trap additional heat in the atmosphere.
A coal-fired power station, for example, releases carbon dioxide as it generates electricity.
Deforestation adds to the problem by reducing the carbon stored in vegetation.
Growing trees absorb carbon dioxide, while clearing a forest removes an important store of carbon.
If cleared land remains bare, the trees that once absorbed emissions from other sources can no longer do so.
Reducing dependence on fossil fuels can slow the increase in emissions.
Cleaner energy and efficient transport meet everyday needs with less dependence on fossil fuels.
Replacing some car journeys with reliable public transport reduces fuel use per passenger.
Protecting and restoring forests can also help retain carbon.
Maintaining existing forests preserves stored carbon while supporting the livelihoods of neighbouring communities.
A community that cares for restored trees helps them survive long enough to store more carbon as they grow.
Limiting warming requires sustained cuts in emissions alongside careful protection of forests.
`,
  "9|Noise Pollution": `
Noise pollution disrupts sleep, learning and daily life in crowded towns.
Near busy roads and building sites, persistent noise makes even ordinary tasks such as studying or resting difficult.
The needless use of vehicle horns is a common source of disturbance.
Drivers who honk repeatedly in stationary traffic add to the noise without clearing the road.
In a classroom beside a busy junction, pupils often struggle to hear their teacher above the repeated blasts of horns.
Construction work continuing late into the evening creates a further disturbance for nearby households.
The sound of drilling carries into bedrooms even after families close their windows.
A child kept awake by work next door may find it harder to concentrate in class the following day.
Clearly marked quiet zones can discourage needless honking near schools and hospitals.
Consistent enforcement gives drivers a reason to respect the limits in places where quiet matters.
A sign outside a hospital is effective when drivers understand the restriction and see it consistently enforced.
Reasonable working hours protect residents from late construction noise.
Scheduling the loudest tasks during daylight gives builders time to work while protecting neighbours' rest.
Advance notice of an unavoidable noisy task helps families plan around a short period of disruption.
Considerate behaviour and clear local rules make shared spaces quieter and healthier.
`,
  "9|Corruption": `
Corruption erodes public trust when people abuse positions of responsibility for private gain.
Citizens bear the cost when access to ordinary services depends on unofficial payments or public funds are diverted.
Unclear procedures create opportunities for improper demands.
An applicant who is unaware of the official fee has little basis for challenging an additional charge.
Someone seeking a routine document may face repeated delays after refusing to pay an unofficial fee.
Opaque decisions about public spending create another opportunity for corruption.
When the reasons for awarding contracts remain hidden, favouritism is difficult to detect.
A community may be left with an unfinished facility even though funds were allocated to build it.
Published procedures and fees make public services more transparent.
Clear information enables applicants to question improper demands and distinguish them from legitimate charges.
A service office that displays its fees gives every visitor the same basis for checking a charge.
Independent review strengthens accountability for spending decisions.
Reviewers examine financial records alongside completed work to establish whether public funds were used as intended.
Publishing the reasons for a contract award lets residents compare the original decision with the work delivered.
Honest service and fair scrutiny are essential to rebuilding confidence in public institutions and their decisions.
`,
  "9|A Tea Stall": `
A roadside tea stall is an iconic, sensory-rich landmark of urban life in Bangladesh, especially beside crowded city markets and roaring intersections.
First and foremost, this humble tin-roofed corner offers weary city dwellers an affordable, comforting escape through its sights, sounds, and flavors.
Because busy commuters spend hours battling humid traffic and noisy streets, stepping into a warm, familiar spot provides instant physical relief.
For instance, even over honking buses and ringing rickshaw bells, the hiss of a blackened kettle and clinking spoons draw passersby toward the rich aroma of boiling tea leaves, crushed ginger, and sweet condensed milk.
Under a single dangling bulb, tired rickshaw pullers and office clerks sit on worn benches, wrapping their fingers around scalding glasses of frothy malai cha alongside crispy singaras from glass jars.
By engaging all five senses, a simple cup melts away daily exhaustion while sustaining the hardworking seller's modest livelihood.
Beyond physical refreshment, the stall also serves as an informal neighborhood parliament where strangers connect across social boundaries.
Since people from vastly different occupations gather here during short breaks, lively conversation naturally flows over steaming cups.
For example, a passing shopper might share early news of a market price hike, while students and workers debate cricket scores or local politics.
Through these daily exchanges, the counter builds genuine community trust and keeps neighbors informed.
Ultimately, a well-run city tea stall is far more than a tiny roadside shop; it is the beating sensory and social heart of everyday urban life.
`,
  "11|Climate Change and Bangladesh": `
Climate change places Bangladesh's coastal communities and outdoor workers under growing pressure to adapt their daily lives.
In coastal districts, rising seas and storm surges can contaminate sources of freshwater on which families and farmers depend.
When salt enters a pond or field, it may remain there after floodwater recedes, making water unsafe to drink or crops difficult to grow.
For instance, a village that relies on a single pond may have to collect drinking water from a distant source after a surge.
The time spent fetching water adds to the burden on households already struggling to maintain their livelihoods.
Extreme heat presents a related challenge for people whose work keeps them outdoors for much of the day.
Workers without reliable access to shade, drinking water and rest face greater difficulty recovering from prolonged exposure to high temperatures.
A worker who cannot choose when to work may have to accept these conditions to earn a daily wage.
A construction team can reduce that strain by scheduling strenuous tasks for cooler hours and providing shaded breaks throughout the day.
Such practical measures help communities manage immediate risks while longer-term efforts to reduce greenhouse gas emissions continue.
Bangladesh's resilience depends on adaptation shaped by local needs and sustained international action to limit further warming.
`,
  "11|Traffic Congestion in Dhaka": `
Traffic congestion in Dhaka makes daily journeys unpredictable, costing residents valuable time and disrupting essential services.
One source of congestion is the concentration of schools, offices and services along a limited number of busy corridors.
When these institutions open at similar times, many travellers enter the same roads before earlier queues have cleared.
For instance, a parent taking a child to school may reach a junction just as office commuters arrive from several directions.
The resulting delays spread beyond the junction because vehicles waiting to turn can obstruct routes that would otherwise be clear.
Disorderly stopping makes this pressure worse by reducing the road space available to moving traffic.
When a bus stops in a through lane, following vehicles must brake or merge, creating further queues behind it.
Even a short stop can have a lasting effect when the queue behind it reaches the previous junction.
At a crowded junction, a bus collecting passengers beside the crossing can delay vehicles approaching from intersecting roads.
Convenient designated stops, supported by consistent enforcement, would give passengers safer places to board while keeping through lanes clear.
More reliable journeys in Dhaka require coordinated transport services and careful management of the street space available to everyone.
`,
  "11|Dengue in Bangladesh": `
Recurring dengue outbreaks strain families and health services in Bangladesh, making prevention around homes especially important.
Water collecting in ordinary containers provides breeding sites for the Aedes mosquitoes that can transmit dengue.
Even a small amount of standing water can support mosquito larvae when a container remains undisturbed for several days.
A discarded bucket on a rooftop, for example, can collect rainwater long after its owner has stopped using it.
Removing such containers and covering stored water reduces opportunities for mosquitoes to breed near people.
Protection during the day also matters because Aedes mosquitoes commonly bite when people are travelling, studying or working.
Families who concentrate only on nighttime precautions may overlook exposure during a morning journey or an afternoon break.
Such precautions are especially useful when a journey or outdoor activity makes it difficult to avoid places where mosquitoes are active.
A pupil waiting for a school bus can use suitable repellent and clothing that covers exposed skin to reduce the chance of bites.
Schools and health services can reinforce these precautions while helping families recognise when symptoms require prompt medical assessment.
Sustained prevention combines the removal of breeding sites with practical guidance that people can use throughout the day.
`,
  "11|Food Adulteration": `
Food adulteration undermines consumer trust and exposes households to avoidable health risks.
The prospect of higher profits encourages some traders to misrepresent the quality of their products.
Because inferior ingredients can resemble genuine ones, buyers may find it difficult to detect a substitution by sight alone.
Diluted milk sold at the price of pure milk, for instance, leaves families paying for a quality they never receive.
Such deception transfers the cost of the seller's dishonesty to households that rely on the product for daily nourishment.
Weak regulatory oversight allows these practices to persist in busy markets.
When inspections and laboratory tests are irregular, dishonest traders have little reason to expect that a misleading claim will be investigated.
If contaminated milk remains on sale, families may consume harmful substances repeatedly before they notice any sign of a problem.
For example, a complaint about suspicious milk may achieve little if no timely test identifies the contamination before more families buy it.
Regular testing and proportionate penalties can make enforcement credible while verified public findings help consumers avoid affected products.
Curbing food adulteration requires consistent market monitoring and public vigilance to protect both household budgets and health.
`,
  "11|Price Hike": `
Rising prices place increasing pressure on household budgets in Bangladesh, especially among families whose incomes remain fixed.
Disruptions to supply can make everyday essentials more expensive even when consumer demand changes little.
When heavy rain delays transport or damages crops, less fresh produce reaches the market and sellers face higher costs per usable unit.
Vegetables arriving late after a period of heavy rain may therefore sell at a higher price while supplies remain scarce.
For a family on a fixed wage, spending more on the same basket of food leaves less money for other necessities.
Limited competition can compound these pressures when buyers have few alternatives within reasonable travelling distance.
If only a handful of sellers serve a neighbourhood, households may struggle to compare offers or challenge unexplained price increases.
The cost of travelling to a cheaper market may exceed the saving on a small purchase, particularly for a household without spare cash.
A resident without affordable transport may have to accept the local price even when another market offers a cheaper supply.
Publishing reliable local prices and investigating credible complaints can help buyers compare offers and authorities identify practices that warrant review.
An effective response to rising prices combines reliable supplies with transparent markets and support for vulnerable households.
`,
  "11|Earthquake Risk in Bangladesh": `
Earthquake risk in Bangladesh depends partly on the vulnerability of buildings and the preparedness of the communities that use them.
In densely populated areas, poorly designed or altered buildings can expose residents to serious structural danger during shaking.
Earthquakes produce sideways forces that a building must be designed to resist, and unassessed alterations may weaken its structural system.
A building with substantial changes to its layout, for instance, may require professional assessment before its safety can be established.
Regular assessment and consistent application of building standards can guide decisions about strengthening unsafe structures.
Even where buildings are sound, limited preparedness can make the aftermath of an earthquake more difficult to manage.
Without a clear plan, people may struggle to locate reliable information or account for others after moving to safety.
If several people give conflicting accounts of who was present, responders may lose valuable time checking the information.
At a school, a practised attendance procedure helps staff identify missing pupils and communicate accurate information to responders.
Regular drills reveal gaps in these arrangements and give staff and pupils time to clarify their responsibilities.
Reducing earthquake losses calls for professionally assessed buildings and sustained preparation within the communities that occupy them.
`,
  "11|Deforestation": `
Deforestation in Bangladesh threatens wildlife habitats and the livelihoods of communities that depend on nearby forests.
Competition for land can divide continuous forest into smaller areas as roads, farms and settlements expand.
When habitats become isolated, some animals find it harder to move between feeding grounds or reach suitable mates.
A road cutting through a forest, for example, may separate an animal's feeding area from the shelter it needs.
Land use planning informed by habitat assessments can identify routes that preserve important connections between forest areas.
Demand for timber and fuelwood creates further pressure where communities have few affordable alternatives.
If extraction exceeds natural regeneration, nearby woodland gradually loses the resources on which local households depend.
Where fuel is essential for cooking and alternatives are costly, a restriction on collection alone may be difficult for families to follow.
A family that once collected fuelwood close to home may have to travel farther as accessible woodland disappears.
Community management and fair access to forest benefits can give residents a practical stake in restoration and responsible use.
Lasting conservation depends on protecting ecologically important areas while recognising the livelihood needs of neighbouring communities.
`,
  "11|Road Accidents": `
Road accidents impose a heavy human and economic cost on Bangladesh, particularly where pedestrians have little protection.
Excessive speed increases the danger of a collision by reducing the time available for a driver to react.
At higher speeds, a vehicle also needs more distance to stop, even after the driver notices a hazard.
At a school crossing, a speeding driver may be unable to stop when a pupil steps into the road.
Lower speed limits near schools and consistent enforcement give drivers more opportunity to respond safely.
Unsafe street design creates further exposure for pedestrians who must share road space with moving vehicles.
When pavements end abruptly or are blocked, people on foot may have to enter the carriageway to continue.
A painted crossing offers limited protection when its approach is hidden by parked vehicles or its markings have faded.
A pupil walking home may have to step around a parked vehicle into traffic where the footpath is obstructed.
Connected pavements and well-maintained crossings provide a safer route and reduce the need for such manoeuvres.
Reducing road injuries requires sustained attention to both driving behaviour and the streets that people use every day.
`,
  "11|Corruption": `
Corruption erodes confidence in public institutions by diverting resources and making ordinary services harder to obtain.
Opaque procedures create opportunities for officials to demand payments that have no basis in published rules.
When applicants cannot find an official fee or expected timeline, they may struggle to distinguish a legitimate delay from an improper demand.
For instance, a citizen seeking a routine document may pay an unofficial charge because the process is unclear.
Displaying fees and procedures openly gives applicants a way to question such demands and seek a fair review.
Corruption in public contracts can also deny communities the services for which they have already paid.
If awards escape scrutiny, connections may influence decisions and weaken the incentive to deliver work of the promised quality.
Without records of how a contractor was selected and how the work was inspected, residents have little basis for questioning the outcome.
A poorly built local facility may require expensive repairs, leaving residents to bear the cost of an unaccountable decision.
Independent review of contract awards and completed work can reveal discrepancies and support fair investigations.
Public trust grows when decisions are transparent, complaints receive a fair hearing and misuse of resources has consequences.
`,
  "11|Unemployment in Bangladesh": `
Unemployment in Bangladesh reflects a gap between the work people are prepared to do and the opportunities available to them.
One difficulty arises when education provides theoretical knowledge with limited opportunity to practise workplace skills.
Employers may ask applicants to demonstrate a task that a graduate has studied but rarely performed under supervision.
A graduate who understands accounting principles, for instance, may need practice preparing a complete set of records.
Supervised placements and practical assessments help learners develop these skills and give employers clearer evidence of their abilities.
The location of jobs creates another barrier when suitable employers are concentrated in a few cities.
Applicants elsewhere must weigh the cost of relocation or commuting against the uncertain prospect of finding suitable work.
Training alone cannot remove this barrier if the work for which people are qualified remains concentrated far from their homes.
For a qualified worker in a district with few employers, a growing local enterprise could offer an opportunity close to home.
Reliable infrastructure and fair access to finance can help viable regional businesses expand and create productive jobs.
An effective response combines practical preparation for work with investment that broadens employment opportunities across regions.
`,
  "9|Metro Rail": `
Dhaka's metro rail offers commuters a dependable alternative to the delays of congested roads.
Travelling on a separate track, trains bypass the junctions where buses frequently become trapped in traffic.
During the busiest working hours, passengers are therefore less exposed to unpredictable road delays.
The train timetable gives passengers a way to plan onward connections before leaving home.
An office worker can estimate the departure time more confidently by allowing for the journey to the station.
The time saved can be especially useful to workers who need to collect children after work.
The convenience of the service depends partly on how easily passengers reach and leave its stations.
Convenient connections and accessible stations help more people make use of the railway.
Passengers arriving by bus need a safe route between the stop and the station entrance.
Working lifts and clearly marked routes are particularly important for older passengers and people with disabilities.
At a crowded entrance, an orderly queue leaves space for passengers coming out.
Regular maintenance keeps both station facilities and trains dependable throughout the working week.
A well connected metro can make daily travel more comfortable and predictable for Dhaka's residents, from the morning commute to the journey home.
`,
  "9|July Revolution 2024": `
The July Revolution of 2024 marked a turning point in Bangladesh's recent history.
It began with student demonstrations against quotas in government jobs.
At issue was how recruitment could balance merit with reserved places, especially after a High Court ruling restored a quota for descendants of freedom fighters.
University campuses became gathering places where students organised marches and voiced their demands in cities across the country.
As clashes intensified, reports of deaths and injuries deepened public anger.
Online posts helped students share updates and coordinate gatherings, although the authorities later restricted internet access.
By late July, the Supreme Court had reduced the quotas, but demands for justice and accountability continued to grow.
Workers, professionals and other citizens joined students in demonstrations on city streets.
Their demands increasingly concerned the conduct of government and the use of state power.
On 5 August, Prime Minister Sheikh Hasina resigned and left Bangladesh.
An interim administration led by Muhammad Yunus took office on 8 August, facing demands for reform and investigation.
For families who lost relatives, calls for investigations carried an intensely personal meaning.
The uprising left Bangladesh facing the difficult task of turning hopes for change into lasting improvements in its democratic institutions.
`,
  "9|A Book Fair": `
A book fair turns the pleasure of reading into a lively meeting between readers, writers and publishers.
At a fair in Bangladesh, colourful stalls display poetry, fiction, textbooks and books for younger readers.
Visitors browse the shelves, compare editions and read a few pages before choosing a book.
A student looking for a collection of poems can discover several unfamiliar writers in one afternoon.
A small publisher can introduce a new writer whose work is rarely stocked in local shops.
A brief conversation with a bookseller often opens the door to an unexpected discovery.
Such exchanges give the fair a social character that extends beyond the purchase of books.
Public readings and discussions invite audiences to explore the ideas behind the books on display.
Children listening to a story can ask their parents to help them find another book by its author.
Clear signs and open paths help families move comfortably between stalls when the fair becomes crowded.
A well-informed bookseller helps first-time visitors navigate the stalls and find titles suited to their interests.
A book chosen during a brief conversation can open up an interest that lasts for years.
By connecting readers with books and with one another, a fair strengthens the habit of reading.
`,
  "9|A Moonlit Night": `
A clear, moonlit night lends the countryside a quiet beauty that daylight rarely reveals.
Pale light spills across fields and paths, tracing the dark outlines of trees against the distant horizon.
On the pond, the moon's reflection shivers with every passing ripple.
Along the bank, the dark outlines of reeds stand out against the silver water.
A night bird's call carries from a distant tree through the still air.
As the moon climbs higher, the shadows shorten and the path beside the houses becomes easier to see.
Families sometimes sit outside after their work is finished, enjoying the cool air and familiar landscape.
Neighbours speak softly about the day's events while children watch the shifting patterns of light.
Beyond the courtyard, familiar fields seem to stretch farther into the silver distance, their boundaries softened by the pale light of the moon.
When a cloud slips across the moon, the outline of a tree almost dissolves into darkness.
A moment later the light returns, and the pond shines again beneath the branches.
These brief changes give an ordinary evening a character that stays in the memory.
The stillness, silver water and changing shadows make a moonlit night a lovely part of village life.
`,
  "9|Artificial Intelligence": `
Artificial intelligence is quietly reshaping how we learn, work, and solve everyday problems by enabling machines to mimic human reasoning and learn from vast data.
Today, this technology boosts speed and precision across multiple vital fields.
Because modern systems analyze massive amounts of information far faster than humans, they help professionals and learners make smarter decisions in less time.
For instance, doctors use AI tools to detect early signs of disease in medical scans, farmers predict weather patterns to protect crops, and students clarify difficult concepts through interactive tutors.
By automating complex tasks, AI saves valuable time and expands human capability across society.
Yet this remarkable convenience carries serious risks when the technology is misused or trusted blindly.
Since AI predicts patterns rather than truly understanding reality, careless reliance can spread misinformation, violate privacy, and weaken independent human effort.
For example, criminals use AI-generated deepfakes to deceive the public on social media, while students often copy automated essays instead of practicing critical thinking.
If people surrender their judgment to unverified machine outputs, society risks losing both public trust and essential analytical skills.
Ultimately, while artificial intelligence holds immense power to advance human progress, its true value depends on responsible guidance rather than blind dependence.
`,
  "9|A Rainy Day": `
A rainy day transforms the familiar rhythm of daily life into a quiet, refreshing pause soaked in cool air and grey skies.
For many people, especially students and nature lovers, heavy monsoon showers bring a welcome sense of relief and joy.
Because scorching summer heat often leaves towns and villages exhausted, sudden rainfall cools the earth and washes dust from the trees.
For instance, children splash happily in muddy puddles, families gather indoors over hot tea and crispy snacks, and schools often declare an unscheduled holiday.
By slowing down hectic routines, a downpour creates rare moments of warmth, comfort, and simple happiness at home.
Yet the same relentless rain causes severe hardship for those who depend on daily outdoor labor to survive.
Since waterlogged streets and flooded alleys paralyze city traffic and halt construction work, low-income earners lose their vital daily wages.
For example, rickshaw pullers wait soaked under shop awnings without passengers, while commuters wade through knee-deep water to reach their workplaces.
When poor drainage turns a pleasant shower into urban flooding, the beauty of the season quickly becomes a struggle for survival.
Ultimately, a rainy day reveals two contrasting faces of nature, offering peaceful comfort to some while testing the resilience of others.
`,
  "9|Tree Plantation": `
Planting trees in suitable places helps communities create healthier and more comfortable surroundings.
Trees offer shade along roads and in school grounds, making outdoor spaces more comfortable during hot weather.
A shaded corner of a schoolyard offers pupils a welcome resting place between lessons.
Leaves also release moisture into the air, which can help cool the immediate surroundings.
Tree roots also help bind the soil where heavy rain would otherwise wash it away.
Along roads, planting sites should leave room for pedestrians and keep drivers' views clear.
The benefits of planting depend on choosing species that suit the local soil and climate.
Trees provide food and shelter for birds, insects and many other living things.
A diverse planting of suitable native species supports a wider range of wildlife than a single species.
Young trees need care long after the day of planting, particularly during dry periods.
A school group can record the progress of young trees recently planted beside the school fence and organise a watering rota for dry weeks.
Checking which trees survive helps the group improve its choice of planting sites the following year.
Thoughtful planting and patient care can leave a greener environment for the next generation.
`,
  "9|Honesty": `
Honesty is the habit of speaking truthfully and acting fairly, even when an easier choice tempts us.
In school, honest behaviour helps teachers and pupils trust one another's words and recognise each person's work.
A pupil who admits a mistake gives the teacher a clearer chance to identify and explain the misunderstanding.
In a group project, students practise honesty by acknowledging the contributions of their classmates.
Giving everyone fair credit encourages the group to take responsibility for the quality of its work.
It also makes students more willing to share ideas that others can develop and improve.
The value of honesty becomes equally clear in the small transactions of daily life.
Returning a wallet through a responsible adult gives its owner a better chance of recovering it.
A customer who receives too much change shows integrity by returning the extra money.
Telling the truth sometimes feels uncomfortable, especially when an admission brings an unwelcome consequence.
Admitting a mistake may feel uncomfortable, yet a sincere effort to put it right often restores trust.
Adults teach this lesson well when they acknowledge their own errors and explain how they intend to correct them.
Honesty strengthens relationships by making it easier for people to rely on one another.
`,
  "9|The Importance of Learning English": `
Learning English gives students in Bangladesh another means of gaining knowledge and communicating across communities.
A wealth of educational books and articles is available in English, especially in rapidly developing fields.
A student can compare an English explanation of a scientific idea with a Bangla account and examine how each presents the evidence.
Looking at the surrounding sentences helps the learner work out how an unfamiliar term is being used.
A teacher can help the student check whether the term carries the same meaning in both contexts.
English also helps people communicate with others who speak different first languages.
Students use English to discuss projects with learners abroad or participate in international courses.
In some workplaces, colleagues write messages in English to explain plans to international partners.
Regular conversation, attentive listening and short writing exercises gradually build confidence.
A teacher or classmate can identify an unclear expression and suggest a more suitable way to convey the idea.
Reading a short passage aloud before discussing it gives learners another way to notice gaps in understanding.
Setting small, realistic goals makes it easier to notice progress from one week to the next.
Learning English alongside Bangla broadens access to knowledge and opens further opportunities for communication.
`,
  "9|Developing Tourism in Bangladesh": `
Bangladesh's rivers, forests, historic sites and cultural traditions offer considerable potential for carefully planned tourism.
Dependable transport and clear information help travellers reach destinations and arrange a comfortable stay.
A traveller planning a visit needs to know where the bus stops and how to reach the attraction from there.
A visitor unfamiliar with an area benefits from signs and local guides who explain its history and customs.
Tourism creates a source of income for local guides, craftspeople and food sellers.
When residents help plan visits, more of that income can reach the people who maintain the attraction.
Clean facilities and reliable waste collection make destinations pleasant for residents and visitors alike.
Tourism brings lasting benefits when the people who live near a destination help shape its development.
In a forest, careless visitors disturb wildlife and leave rubbish along walking routes.
Clearly marked paths and practical guidance let visitors enjoy the forest while limiting damage to it.
A group following a marked trail, for instance, leaves the surrounding undergrowth undisturbed.
Residents can identify sensitive sites and suggest fair ways to share the income from tourism.
Regular checks of local conditions help planners adjust arrangements when problems emerge.
Better services and responsible visits support livelihoods while preserving Bangladesh's attractions.
`,
  "9|Online Classes": `
Online classes give students a way to continue learning when travelling to school is difficult.
Recorded explanations let learners revisit a difficult topic at their own pace.
A student can pause a demonstration, take notes and repeat a difficult step before attempting an exercise.
Short assignments and discussions help teachers discover which ideas need further explanation.
A clear timetable gives pupils a routine for completing work and keeping track of deadlines.
The benefits of online learning depend partly on access to a suitable device and a reliable connection.
In a household sharing one phone, several children may struggle to attend lessons scheduled for the same hour.
Families sometimes find it expensive to download large videos or join long meetings over mobile data.
Short notes and smaller files allow pupils with limited connections to continue studying.
A brief written summary is easier to download and read on a shared phone than a long video.
A well-organised discussion forum gives learners who missed a live session a way to clarify difficult points.
Schools can identify pupils who need extra help and arrange practical alternatives where resources allow.
Flexible materials, regular feedback and attention to access make online learning more useful to everyone.
`,
  "9|Computer": `
A computer is an electronic device that processes information and supports a wide range of practical tasks.
Students use computers to write documents, organise notes and explore educational materials with their teachers.
When revising an essay, a pupil can rearrange sentences without copying the entire text onto a new page.
Moving a paragraph and rereading the revised version helps the pupil judge the flow of ideas.
Clearly named folders make an earlier draft easier to locate when it is needed.
Learning to manage files and use common applications prepares students for tasks beyond the classroom.
Computers also help organisations record information, communicate with customers and plan daily activities.
A small shop can use daily sales records to identify which products need replenishing before the next busy trading period.
Comparing sales over several weeks helps the owner anticipate changes in demand.
The value of such records depends on accurate entries and careful checking before important decisions.
Keeping copies of important work helps prevent avoidable loss when a device stops working.
Regular breaks and a comfortable workspace make long periods of computer use easier to manage.
Computers are valuable when people use them thoughtfully to organise information, learn and solve practical problems.
`,
  "9|Perseverance": `
Perseverance is the determination to continue a worthwhile effort when progress is slow or a task proves difficult.
A student learning a new skill often needs several attempts before understanding how to complete an exercise.
Each attempt can reveal a specific mistake, giving the student a clearer idea of what to practise next.
A pupil struggling with a mathematics problem can revisit the first step and ask a teacher to explain the difficulty.
Steady effort becomes more productive when the learner is willing to change an approach that has proved ineffective.
Dividing a large task into smaller goals makes progress easier to see over several days.
A learner preparing for a speech might practise one section each evening before speaking in front of the class.
Encouragement from friends or family helps someone return to the task after a disappointing attempt.
Rest also matters because tiredness makes it harder to notice mistakes and learn from feedback.
A fresh attempt often begins with a clearer understanding of what went wrong.
Keeping a record of small improvements reminds the learner that effort is gradually producing results.
Perseverance includes knowing when to seek help or reconsider a goal that is no longer suitable.
Patient effort, reflection and support help people develop skills and face future challenges with confidence.
`,
  "9|A Street Hawker": `
A street hawker is a small trader who sells goods in public places, often from a movable cart.
At first light, some hawkers move through neighbourhoods, calling out the names of the goods they carry.
Beside a busy road, a fruit seller arranges bananas, oranges and seasonal produce on a movable cart.
Customers ask about prices, choose what they need and sometimes discuss the cost before buying.
For a household far from the market, a passing hawker makes a small purchase far more convenient.
Behind the familiar calls lies the daily uncertainty of earning a living from street sales.
Before setting out, the seller must choose how much stock to carry and arrange it for customers to see.
Heavy rain or an unusually quiet street can cut sales sharply, even after hours of work.
Heat, traffic and a shortage of resting places make the seller's long hours outdoors exhausting.
Clear arrangements for trading help sellers earn a living while keeping paths open for pedestrians.
Suitable waste collection points help traders keep the space around their carts clean.
Respectful treatment by customers and local authorities helps traders work without unnecessary disputes.
A street hawker's work connects a modest livelihood with the everyday needs of nearby residents who value a convenient local service.
`,
  "9|Covid-19": `
COVID-19, an infectious illness caused by a coronavirus, disrupted health, education and working life worldwide.
Some people experienced mild symptoms, while others became seriously ill and needed medical care.
The virus spreads through particles released into the air, especially in crowded rooms with poor ventilation.
A supply of fresh outdoor air reduces the concentration of these particles in a shared room.
Following appropriate health advice and seeking care when seriously unwell remain important precautions.
The pandemic also disrupted the routines through which students learned and families organised their days.
During school closures, some pupils joined online lessons readily, while others lacked reliable devices or connections.
Printed materials and regular contact with teachers helped some learners continue studying at home.
For pupils without dependable internet access, printed lessons offered a way to keep up with the class.
Clear information from trusted health services helped families understand changing advice and make informed decisions.
Neighbours supported people who were unwell by helping with everyday needs while taking appropriate precautions.
Schools and health services can prepare for future disruptions by planning how to maintain essential support.
Reliable information, accessible care and practical preparation remain valuable lessons from the pandemic for families, schools and public institutions.
`,
  "9|A School Magazine": `
A school magazine is an annual creative mirror that captures the voice, imagination, and collective spirit of an academic institution.
Above all, this publication serves as an invaluable training ground for budding young writers and editors.
Because regular classroom lessons focus mainly on textbooks and exams, students rarely get a formal platform to express original ideas.
For instance, learners contribute thoughtful essays, short stories, poems, and jokes, while a student editorial committee selects, proofreads, and arranges the pieces under teacher guidance.
By turning hesitant beginners into confident contributors, the magazine nurtures literary talent and teamwork across the campus.
Beyond creative growth, the journal also preserves institutional memories and strengthens bonds within the wider school community.
Since every issue documents annual milestones alongside student perspectives, it connects current pupils with teachers, parents, and former graduates.
For example, readers revisit highlights from cultural festivals, sports tournaments, and science fairs alongside inspiring messages from the headteacher.
Through these shared records, the publication builds lasting pride and keeps school traditions alive long after graduation.
Ultimately, a school magazine is far more than a collection of printed pages; it is a lasting celebration of youth, curiosity, and shared achievement.
`,
  "11|Smart Bangladesh": `
The vision of a Smart Bangladesh places accessible public services and accountable institutions at the centre of digital innovation.
An online application can save citizens time by allowing them to submit documents and track progress from a distance.
For residents far from an administrative centre, avoiding repeated visits reduces travel costs and time away from work.
A worker applying for a routine service, for instance, may check the status without taking another day off.
The time saved matters most when the process is reliable and applicants receive clear information about the next step.
Digital access must also accommodate people with limited connectivity, devices or confidence in using online forms.
Assisted service points and trained staff can help residents complete applications and resolve unusual cases fairly.
A service that works smoothly on a fast connection may still fail for a resident whose connection drops while documents are being uploaded.
At a local service centre, an employee can explain a confusing field and record a complaint when the form fails.
Measuring completion times and complaint outcomes helps institutions identify barriers that remain after a service moves online.
The vision's lasting value depends on whether digital services expand opportunity and give citizens meaningful ways to seek accountability.
`,
  "11|Online vs. Traditional Classroom": `
Online and traditional classrooms offer different kinds of support, and the purpose of a lesson should guide the choice between them.
Online materials give learners control over the pace of independent study, particularly when a demonstration is available as a recording.
A student can pause at an unfamiliar step, try it independently and return to the explanation before continuing.
For instance, a recorded mathematics lesson lets a learner revisit a worked example while attempting a similar problem.
This flexibility is most useful when reliable access and regular feedback help the learner resolve misunderstandings.
A traditional classroom offers immediate interaction when a teacher can observe students' responses during a task.
Seeing where a learner hesitates allows the teacher to adjust an explanation before the same difficulty affects later work.
That immediate feedback can be particularly valuable when a student is learning a physical procedure that is difficult to describe in writing.
During a practical lesson, a teacher can notice a mistake in technique and guide the student through a correction.
Combining a recorded introduction with supervised practice gives each setting a clear role in the learning process.
An effective approach matches the flexibility of digital resources and the immediacy of classroom interaction to students' needs.
`,
  "11|City Life vs. Village Life": `
The choice between city and village life depends on how people balance access to opportunities with the demands of everyday living.
Cities bring universities, employers and specialist services together, giving residents a wider range of options within one area.
This concentration can reduce the time needed to visit several institutions when a person is exploring education or work.
A graduate considering different careers, for instance, may attend several interviews without travelling between distant towns.
Yet high housing costs and crowded transport can absorb part of the advantage of living near these opportunities.
Village life may offer established networks of neighbours who share practical support and maintain close ties to local livelihoods.
Such support can ease daily responsibilities when relatives or neighbours are available to help with care or seasonal work.
The value of that support depends on the relationships available to a particular household and the time its neighbours can offer.
For a family with young children, nearby relatives may make it easier to manage an unexpected change in working hours.
Access to specialist care or advanced training may still require a long journey, making reliable transport particularly valuable.
The better choice for a household depends on its changing priorities for work, services, community and time.
`,
  "11|Artificial Intelligence": `
Artificial intelligence can help students and professionals examine information more efficiently, provided that people continue to evaluate its outputs.
In education, an AI tool can offer an additional explanation when a learner finds a concept difficult to understand.
Because the tool generates responses from patterns in data, its explanation may sound convincing even when an important detail is wrong.
A student checking an algebra solution, for instance, can compare each suggested step with the rules taught in class.
This habit turns a quick response into an opportunity to practise reasoning and identify errors independently.
Responsible use also matters when AI helps professionals review large collections of information.
A system may flag patterns for further examination, but the quality of its suggestions depends on the data and the context of the task.
A confident answer can omit a necessary assumption, so checking the reasoning matters even when the final result looks familiar.
In a medical setting, a qualified clinician can assess a tool's flagged image alongside the patient's history and other evidence.
Human review helps determine whether a suggested finding is relevant before it informs a consequential decision.
AI contributes most effectively when its speed supports informed human judgement and its limitations remain open to scrutiny.
`,
  "11|Moral Values": `
Moral values shape how people exercise judgement, particularly when personal convenience conflicts with fairness or care for others.
Integrity requires people to acknowledge their responsibilities even when avoiding them would be easier.
If a student takes credit for another person's work, the shared assessment no longer reflects what each participant contributed.
In a group project, naming the work completed by each classmate makes the assessment more transparent and fair.
The same commitment to honesty helps public officials explain decisions through rules that citizens can examine.
Compassion adds another dimension to moral judgement by directing attention to the circumstances in which people act.
Listening before reaching a conclusion can reveal whether a mistake arose from deliberate neglect or a difficulty that the person could not control.
The distinction matters because a fair response takes account of both the effect of an action and the circumstances in which it occurred.
A teacher who learns why a pupil missed a deadline can offer appropriate support while explaining the expectations for future work.
Such a response shows how fairness and compassion can work together when the reasons for a decision are clear.
Moral values develop through the repeated practice of honest, fair and considerate judgement in ordinary life.
`,
  "11|The Society I Dream Of": `
The society I dream of gives every person a fair opportunity to learn and a meaningful voice in public decisions.
Educational opportunity depends on whether schools have the resources and skilled teachers their pupils need.
Where distance and poverty limit access, equal spending alone may leave some communities facing greater barriers to attendance and learning.
For instance, a rural school may need reliable transport for teachers as well as suitable classroom materials for pupils.
Investment guided by local needs can help close these gaps and give children more freedom to shape their futures.
Public accountability is equally important because residents should be able to examine how shared resources are used.
When institutions publish spending plans and explain decisions, citizens can identify neglected priorities and ask for a response.
Without a way to question a decision, people most affected by a policy may have little influence over its revision.
An accessible public meeting about a local budget allows residents with disabilities to raise concerns about the spaces they use.
Reporting back on agreed priorities shows how officials have acted on those concerns and gives citizens a basis for further questions.
The society I envisage turns dignity and fairness into practical commitments through accessible education and accountable public life.
`,
  "11|Qualities of a Good Citizen": `
A good citizen combines personal integrity with a willingness to participate thoughtfully in the life of the community.
Integrity becomes visible when a person honours a shared obligation even though doing so is inconvenient.
Returning a borrowed public item on time keeps it available to the next person and demonstrates respect for a common resource.
For example, a student who returns a library book before an examination allows another learner to use it when needed.
Such everyday decisions help maintain the trust on which shared services depend.
Responsible participation also requires citizens to examine public claims and listen to people with different needs.
Checking evidence and considering alternative views can reveal how a proposed decision will affect those who rely on a service.
A proposal that appears inexpensive may still leave some residents without a practical way to reach work or essential services.
At a neighbourhood meeting, a resident discussing a transport route can weigh its cost alongside the needs of people who travel daily.
Officials can support this discussion by explaining their decisions and responding fairly to questions from residents.
Good citizenship grows through consistent honesty, informed participation and respect for the responsibilities people share.
`,
  "11|Importance of Learning English": `
Learning English can broaden students' access to knowledge and communication in Bangladesh when it develops alongside their other languages.
Many academic and professional resources circulate in English, including material that may not yet be available in Bangla translation.
Reading across languages helps learners connect unfamiliar terminology with concepts they already understand and compare explanations of the same subject.
A science student, for instance, can read an English article alongside a Bangla textbook and discuss the evidence with a teacher.
This approach gives learners a way to identify whether a difficulty lies in the language or in the underlying concept.
English also enables communication among people who have different first languages, especially in international study and work.
Effective communication requires learners to adjust their explanations to an audience and clarify responsibilities or ideas when misunderstandings arise.
A learner who identifies the source of confusion can ask a more precise question and choose an appropriate way to study further.
During a presentation, a student can explain a technical term to classmates before using it to describe a finding.
Regular discussion and constructive feedback help the student notice unclear wording and revise it for a different audience.
Learning English is most valuable when practical use expands educational choices and strengthens communication across languages.
`,
  "11|A Memorable Day in My College Life": `
My first morning at college remains vivid because a stranger's kindness transformed an anxious arrival into a welcome beginning.
I reached the campus early, carrying my books and a timetable whose room numbers meant little to me.
The signs on the unfamiliar buildings seemed to point in every direction, and I hesitated at the foot of a staircase.
As I checked the timetable again, another student asked which class I was looking for.
Discovering that we belonged to the same group, we walked upstairs together, laughing at our shared uncertainty.
Inside the classroom, several students were comparing timetables and asking one another about the day's schedule.
My new classmate introduced me to two students nearby, and their conversation gradually drew me into the group.
When the teacher invited us to introduce ourselves, I still felt nervous, but the familiar faces made it easier to begin.
By the end of the lesson, I had written down the room numbers and arranged to meet the others at lunch.
The campus remained unfamiliar as we crossed it together, yet I no longer felt alone in finding my way.
Looking back, I remember how a few minutes of kindness changed the atmosphere of that first day.
The buildings and timetable have faded in my memory, while the warmth of that welcome has stayed with me.
`,
  "11|A Train Journey I Will Never Forget": `
A winter train journey from Chattogram to Sylhet remains vivid in my memory for its changing landscape and an unexpected conversation.
We reached the station before sunrise, when the platform lamps still shone against a pale sky.
As the train gathered speed, rows of buildings gave way to fields and stretches of open water beneath the mist.
As I noted the names of passing stations, an older passenger asked whether I was travelling to visit family in Sylhet.
Our conversation turned to the journeys he had made as a student, years before I began college.
He described waiting at stations with borrowed books and a bag of food packed by his mother.
His recollections gave the names on the station boards a significance I had never noticed before.
When a vendor came through the carriage, we paused to buy tea and then returned to his stories.
Outside, the afternoon light shifted across the fields as the train drew closer to Sylhet.
By the time we arrived, I had come to see the familiar route through another traveller's memories.
I thanked him for the conversation and stepped onto the platform with a new appreciation of the lives passing through each station.
The scenery remains vivid in my memory, along with the unexpected pleasure of sharing part of the journey with a stranger.
`,
};

/* Build teaching paths from the sentences in the revised models. */
(() => {
  GRADES.find(g=>g.k==="9").level="Band 7–8 writing target";
  GRADES.find(g=>g.k==="11").level="Band 8–9 writing target";
  const glossaries={
    "9|Road Accidents in Bangladesh":"reckless=careless about danger; overtakes=passes a vehicle moving ahead; collide=strike one another; pedestrians=people travelling on foot; authorities=people or bodies with official power",
    "9|Food Adulteration":"adulteration=adding inferior or harmful substances to food; substitutes=things used in place of others; misrepresent=describe something inaccurately; penalties=punishments for breaking rules; suspicious=causing doubt or concern",
    "9|Load Shedding":"generation=production of electricity; demand=the amount needed; distribution=the delivery of power to users; overloaded=carrying more than a safe amount; maintenance=work that keeps equipment operating",
    "9|Traffic Jam in Dhaka":"congestion=crowding that slows movement; concentration=the gathering of things in one area; junctions=places where roads meet; obstruction=something blocking movement; designated=officially set aside for a purpose",
    "9|Dengue Fever":"mosquito-borne=spread by mosquitoes; breeding=producing young; discarded=thrown away; exposure=contact with a possible danger; repellents=substances that discourage insects",
    "9|Water Pollution":"effluent=liquid waste released from a process; aquatic=related to water; wastewater=water carrying waste; sewage=wastewater from homes and buildings; disposal=the act of getting rid of waste",
    "9|Environment Pollution":"environmental=related to natural surroundings; airborne=carried through the air; particles=very small pieces; emissions=gases or particles released into the air; recyclable=able to be processed for reuse",
    "9|Global Warming":"fossil=formed from ancient organic material; dioxide=a compound containing two oxygen atoms; atmosphere=the layer of gases around Earth; emissions=substances released into the air; restoration=bringing something back towards its former condition",
    "9|Noise Pollution":"pollution=harmful contamination of surroundings; stationary=not moving; unnecessary=not needed; disruption=interruption of normal activity; considerate=careful about other people's needs",
    "9|Metro Rail":"elevated=built above ground level; predictable=easy to estimate in advance; connecting=joining separate journeys or places; accessible=easy for people to use; carriage=a section of a passenger train",
    "9|July Revolution 2024":"quotas=fixed shares reserved for particular groups; coordinate=organise activities together; accountability=being answerable for actions; interim=temporary until a permanent arrangement; investigations=careful examinations of events",
    "9|A Book Fair":"publishers=people or firms that produce books; browse=look through things before choosing; editions=versions of a published work; colourful=having many bright colours; discussions=conversations about a subject",
    "9|A Tea Stall":"landmark=a familiar place used for orientation; commuters=people who travel regularly to work; aroma=a noticeable pleasant smell; livelihood=a way of earning a living; informal=relaxed and unofficial",
    "9|Early Rising":"uninterrupted=without breaks; responsibilities=duties one is expected to carry out; commuting=travelling regularly to and from work; discipline=control over one's habits; regulate=keep something at a suitable level",
    "9|A Moonlit Night":"landscape=the visible features of an area; reflections=images seen on a surface; outlines=outer shapes of things; courtyards=open spaces surrounded by buildings; noticeable=easy to see or recognise",
    "9|Corruption":"corruption=abuse of a trusted position for gain; transparency=openness about decisions; favouritism=unfair preference for particular people; accountability=being answerable for actions; investigate=examine carefully to establish facts",
    "9|Artificial Intelligence":"reasoning=thinking through an idea logically; precision=the quality of being exact; automating=using machines to perform tasks; deepfakes=convincing digitally fabricated media; analytical=related to examining information carefully",
    "9|A Rainy Day":"neighbour=someone who lives nearby; flooded=covered with water; awning=a covering that shelters a doorway or window; faded=gradually became less strong; vivid=clear and strong in memory",
    "9|Tree Plantation":"erosion=the gradual removal of soil; habitat=the natural home of a living thing; native=originating in a place; monitor=observe progress over time; sensitive=easily affected by change",
    "9|Honesty":"responsibility=a duty to act properly; contributions=work or ideas given to a group; accurately=correctly and precisely; confidence=trust in someone or something; dignity=the worth and respect due to a person",
    "9|The Importance of Learning English":"research=careful study to find information; international=between different countries; clarification=an explanation that makes something clearer; feedback=information used to improve work; meaningful=having a clear purpose",
    "9|Developing Tourism in Bangladesh":"potential=the possibility of future development; livelihoods=ways of earning a living; heritage=places and traditions inherited from the past; guidelines=recommendations for how to act; disturbance=interference with normal conditions",
    "9|Online Classes":"digital=using electronic technology; flexible=able to be adjusted; unstable=not reliable or steady; accessible=easy for people to use; interaction=communication between people",
    "9|Computer":"electronic=using electricity and electronic components; processes=works on information; spreadsheets=documents that organise data in rows and columns; judgement=careful decision-making; sources=places where information comes from",
    "9|Perseverance":"perseverance=continued effort despite difficulty; worthwhile=worth the effort; effectively=in a way that produces the desired result; setbacks=problems that delay progress; reflection=careful thought about an experience",
    "9|A Street Hawker":"perishable=likely to spoil quickly; livelihood=a means of earning a living; designated=officially set aside; trader=a person who buys and sells goods; pedestrians=people travelling on foot",
    "9|Covid-19":"respiratory=related to breathing; infectious=able to spread infection; ventilation=the movement of fresh air through a space; vaccination=receiving a vaccine for protection; continuity=the continuation of an activity",
    "9|A School Magazine":"publication=a work made available to readers; contributions=pieces supplied to a shared project; editorial=related to preparing material for publication; illustrated=accompanied by pictures; inclusive=welcoming people from different backgrounds",
    "11|Climate Change and Bangladesh":"livelihoods=means of earning a living; intrusion=the entry of something unwanted; saline=containing salt; adaptation=adjustment to changing conditions; emissions=substances released into the atmosphere",
    "11|Traffic Congestion in Dhaka":"persistent=continuing over time; mismatch=a lack of agreement between two needs; corridors=main routes connecting areas; bottlenecks=points where movement becomes restricted; enforcement=making sure rules are obeyed",
    "11|Smart Bangladesh":"inclusive=accessible to people from different backgrounds; platforms=systems that support digital services; assisted=provided with help; procedures=established ways of doing things; measurable=able to be assessed",
    "11|Online vs. Traditional Classroom":"flexibility=the ability to adjust to different needs; complex=having many connected parts; asynchronous=occurring at different times; supervised=guided by someone responsible; equitable=fair in the distribution of opportunities",
    "11|City Life vs. Village Life":"proximity=nearness; specialised=focused on a particular field; concentration=the gathering of things in one area; agricultural=related to farming; specialist=a person with advanced knowledge in a field",
    "11|Dengue in Bangladesh":"recurring=happening repeatedly; contributing=helping to cause a result; surveillance=systematic monitoring of a situation; anticipate=expect and prepare for; coordinated=organised to work together",
    "11|Food Adulteration":"adulteration=degrading food by adding or substituting substances; substitution=replacement of one thing by another; proportionate=appropriate to the seriousness of a case; traceable=able to be followed to its origin; enforcement=making sure rules are obeyed",
    "11|Price Hike":"purchasing=acquiring goods by paying for them; disruptions=interruptions to normal supply; availability=the extent to which goods can be obtained; constraints=limits on what is possible; proportionately=in a way suited to the scale of a problem",
    "11|Artificial Intelligence":"reasoning=thinking through an idea logically; precision=the quality of being exact; automating=using machines to perform tasks; deepfakes=convincing digitally fabricated media; analytical=related to examining information carefully",
    "11|Earthquake Risk in Bangladesh":"seismic=related to earthquakes; tectonic=related to movements of Earth's crust; vulnerability=the state of being at risk of harm; reunification=bringing separated people together again; preparedness=being ready for an emergency",
    "11|Moral Values":"integrity=consistent honesty and sound judgement; concealment=the act of hiding something; compassionate=showing concern for others; equitable=fair in meeting different needs; reflective=carefully considering an experience",
    "11|Deforestation":"deforestation=the loss of forest cover; ecological=related to living things and their surroundings; fragmentation=division into smaller disconnected parts; biodiversity=the variety of living organisms; regeneration=the process of growing again",
    "11|The Society I Dream Of":"dignity=the worth and respect due to a person; equitable=fair in distributing opportunities; transparent=open about decisions; accountable=answerable for actions; aspirations=hopes or ambitions",
    "11|Road Accidents":"excessive=greater than is reasonable; collision=an impact between moving objects; pedestrians=people travelling on foot; maintenance=work that keeps something in good condition; coordinated=organised to work together",
    "11|Corruption":"entrusted=given responsibility for something; opaque=difficult to understand or examine; retaliation=harmful action taken in response to a complaint; scrutiny=close examination; credible=worthy of belief",
    "11|Unemployment in Bangladesh":"mismatch=a lack of fit between two things; supervised=guided by someone responsible; infrastructure=basic systems needed for activity; viable=capable of succeeding; adaptable=able to adjust to change",
    "11|Qualities of a Good Citizen":"integrity=consistent honesty and sound judgement; inconvenient=difficult or troublesome at the time; criticism=reasoned assessment of weaknesses; informed=based on relevant knowledge; responsive=ready to act on people's needs",
    "11|Importance of Learning English":"substantial=large or important in amount; evaluating=judging quality using evidence; intercultural=between different cultural backgrounds; register=language suited to a situation; proficiency=skill in using a language",
    "11|A Memorable Day in My College Life":"unfamiliar=not previously known; hesitation=a pause caused by uncertainty; tentative=uncertain or cautious at first; confidence=belief in one's ability; generosity=willingness to give help or time",
    "11|A Train Journey I Will Never Forget":"vivid=clear and strong in memory; landscape=the visible features of an area; recollections=memories of past experiences; significance=the importance or meaning of something; carriage=a section of a passenger train"
  };
  const extraVocabulary=`adulteration=adding inferior or harmful substances to food; reckless=careless about danger; pedestrians=people travelling on foot; authorities=bodies with official power; substitution=replacing one thing with another; regulators=officials who oversee rules; generation=production of electricity; distribution=delivery to users; overloaded=carrying more than a safe amount; maintenance=work that keeps equipment operating; concentration=the gathering of things in one place; designated=officially set aside; congestion=crowding that slows movement; obstruction=something blocking movement; mosquito-borne=spread by mosquitoes; breeding=producing young; exposure=contact with a possible danger; repellents=substances that discourage insects; effluent=liquid waste released from a process; aquatic=related to water; wastewater=water carrying waste; sewage=wastewater from homes and buildings; disposal=the act of getting rid of waste; airborne=carried through the air; particles=very small pieces; emissions=substances released into the air; recyclable=able to be processed for reuse; dioxide=a compound containing two oxygen atoms; atmosphere=the layer of gases around Earth; restoration=bringing something back towards its former condition; disruption=interruption of normal activity; considerate=careful about other people's needs; elevated=built above ground level; predictable=easy to estimate in advance; accessible=easy for people to use; commuters=people regularly travelling to work or school; carriage=a section of a passenger train; uprising=a large public movement against authority; quotas=fixed shares reserved for particular groups; accountability=being answerable for actions; investigations=careful examinations of events; associated=connected with something; publishers=people or firms that produce books; browsing=looking through things before choosing; cultural=related to the arts and traditions; utensils=tools used to prepare or serve food; hygienic=clean in a way that protects health; informal=relaxed and unofficial; modest=small or limited; concentration=close attention to a task; consistent=regular and steady; maintain=keep something in a particular state; silhouettes=dark outlines seen against a lighter background; landscape=the visible features of an area; reflections=images seen on a surface; outlines=outer shapes of things; noticeable=easy to recognise; transparency=openness about decisions; favouritism=unfair preference for particular people; investigate=examine carefully to establish facts; recognising=identifying familiar features; patterns=regular arrangements or relationships; accuracy=the quality of being correct; judgement=the ability to make careful decisions; reasoning=the process of thinking through an idea; constructive=helpful in improving something; disruption=interruption of normal activity; drainage=the removal of excess water; erosion=the gradual removal of soil; habitat=the natural home of a living thing; native=originating in a place; monitor=observe progress over time; sensitive=easily affected by change; contributions=work or ideas given to a group; accurately=correctly and precisely; dignity=the worth and respect due to a person; research=careful study to find information; clarification=an explanation that makes something clearer; feedback=information used to improve work; meaningful=having a clear purpose; heritage=places and traditions inherited from the past; livelihoods=ways of earning a living; guidelines=recommendations for how to act; disturbance=interference with normal conditions; flexible=able to be adjusted; unstable=not reliable or steady; interaction=communication between people; electronic=using electricity and electronic components; spreadsheet=a document organising data in rows and columns; perseverance=continued effort despite difficulty; worthwhile=worth the effort; effectively=in a way that produces the desired result; setbacks=problems that delay progress; designated=officially set aside; pedestrians=people travelling on foot; respiratory=related to breathing; infectious=able to spread infection; ventilation=the movement of fresh air through a space; vaccination=receiving a vaccine for protection; editorial=related to preparing material for publication; publication=a work made available to readers; illustrated=accompanied by pictures; intrusion=the entry of something unwanted; saline=containing salt; adaptation=adjustment to changing conditions; persistent=continuing over time; mismatch=a lack of agreement between two needs; corridors=main routes connecting areas; bottlenecks=points where movement becomes restricted; enforcement=making sure rules are obeyed; inclusive=accessible to people from different backgrounds; measurable=able to be assessed; asynchronous=occurring at different times; equitable=fair in the distribution of opportunities; proximity=nearness; specialised=focused on a particular field; recurring=happening repeatedly; surveillance=systematic monitoring of a situation; anticipate=expect and prepare for; proportionate=appropriate to the seriousness of a case; traceable=able to be followed to its origin; constraints=limits on what is possible; proportionately=in a way suited to the scale of a problem; computational=related to processes carried out by computers; plausible=appearing believable; consequential=having important effects; seismic=related to earthquakes; tectonic=related to movements of Earth's crust; vulnerability=the state of being at risk of harm; preparedness=readiness for an emergency; integrity=consistent honesty and sound judgement; concealment=the act of hiding something; compassionate=showing concern for others; deforestation=the loss of forest cover; ecological=related to living things and their surroundings; biodiversity=the variety of living organisms; regenerate=grow again after damage; transparent=open about decisions; accountable=answerable for actions; expenditure=money spent on something; excessive=greater than is reasonable; collision=an impact between moving objects; entrusted=given responsibility for something; opaque=difficult to understand or examine; retaliation=harmful action in response to a complaint; scrutinise=examine closely and critically; infrastructure=basic systems needed for activity; viable=capable of succeeding; qualifications=skills or credentials gained through training; participation=active involvement; informed=based on relevant knowledge; substantial=large or important in amount; evaluating=judging quality using evidence; register=language suited to a situation; proficiency=skill in using a language; unfamiliar=not previously known; hesitation=uncertainty that delays action; generosity=willingness to give help; vivid=clear and strong in memory; recollections=memories of past experiences; significance=the importance or meaning of something; unfamiliar=not previously known; uncertainty=the state of not being sure; sustained=continued over a period of time; resilience=the ability to recover or adapt; proportionate=appropriate to the seriousness of a case; misrepresentation=an inaccurate account of something; transparent=open about decisions; accessible=easy for people to use; obstruction=something blocking movement; isolation=separation from other people; critical=careful in judging evidence; collaborative=involving people working together; concentration=the gathering of things in one area; concentration=close attention to a task; respectful=showing consideration for others; productive=achieving useful results; practical=concerned with what can be done; dependable=able to be relied on; circumstances=the conditions affecting a situation; routine=a regular pattern of activity; gradually=slowly over time; informative=providing useful information; efficient=working without unnecessary waste; preventive=aimed at stopping a problem; suitable=appropriate for a purpose; reliable=able to be trusted; responsibly=with care for consequences; selection=the process of choosing; recognise=identify something familiar; regulated=controlled by established rules; coordinated=organised to work together; meaningful=having a clear purpose; precisely=accurately and exactly; particularly=especially; priority=something given attention before other things`;
  const foundationVocabulary=`beautiful=pleasing to look at; happiness=the feeling of being happy; brighter=shining more strongly; rickshaw=a small vehicle pulled or driven by a person; burning=giving off strong heat; hardworking=putting steady effort into work; complains=expresses unhappiness about something; breakfast=the first meal of the day; corrects=puts something right; clothes=items worn on the body; farmer=a person who grows crops or keeps animals; vegetables=plants eaten as food; droughts=long periods with little rain; potatoes=starchy vegetables that grow underground; cabbages=vegetables with tightly packed leaves; tomatoes=soft red fruits used in cooking; backbone=the main support of something; cleanliness=the state of being clean; passengers=people travelling in a vehicle; travellers=people going from place to place; returning=going back to a place; customers=people buying goods or services; movement=the act of moving; business=work involving trade; butterflies=insects with large colourful wings; colourful=having many bright colours; marigolds=plants with bright yellow or orange flowers; branches=parts growing out from a tree; jasmine=a plant with sweet-smelling flowers; grandmother=the mother of a parent; wonderful=very pleasing or impressive; villagers=people living in a village; diamonds=hard precious stones; charming=pleasant and attractive; feathers=the light covering on a bird; pleasant=enjoyable or pleasing; harmless=not likely to cause harm; following=doing what an instruction says; precious=very valuable; exercise=physical activity for health; cheerful=happy and positive; healthy=in good health; bullocks=male cattle used for work; cowshed=a shelter for cows; familiar=well known; manure=animal waste used to help plants grow; countryside=land outside towns and cities; excitement=a strong feeling of interest; traditions=customs passed between generations; gathering=a meeting of people; enjoyment=pleasure in an activity; entertain=provide enjoyment; educational=helping people learn; information=facts about something; engineers=people who design or build things; accounts=records of money received and spent; variety=a range of different things; association=an organised group; encouraged=gave someone support or confidence; struggled=worked through difficulty; education=the process of learning; secretly=without others knowing; progress=movement towards improvement; educated=having received an education; experiments=tests used to discover something; scientists=people who study the natural world; explained=made something clear; enjoyable=pleasant to experience; departure=the act of leaving; announced=made something known publicly; relatives=members of a family; platform=a raised area beside a railway track; luggage=bags carried on a journey; porters=people who carry luggage; patiently=without becoming annoyed by delay; character=the qualities of a person; difficulty=a problem or challenge; electricity=energy used to power devices; cooperates=works together with others; factories=buildings where goods are made; switching=changing from one state to another; stations=places where trains or services operate; decorated=made attractive with added objects; festivals=days of public celebration; natural=found in nature; photographs=pictures made with a camera; programmes=planned activities or broadcasts; publishes=makes writing available to readers; victories=successes in contests; attractive=pleasant to look at; travelling=going from place to place; knowledge=information and understanding; generations=groups of people born around the same time; industries=businesses that produce goods or services; treatment=work to improve a condition; poisonous=capable of causing harm if taken in; pandemic=an outbreak spreading across many countries; symptoms=signs of illness; infected=affected by a disease-causing organism; prevention=stopping something from happening; mosquitoes=small flying insects that can bite; cooperation=working together towards a goal; discipline=careful control of behaviour; crossings=places where people cross a road; vehicles=machines used to transport people or goods; opportunities=chances to do something; universities=institutions for higher education; stressful=causing worry or pressure; construction=the process of building; loudspeakers=devices that make sound louder; processions=groups moving together in a ceremony; international=between different countries; recognised=officially accepted or identified; determined=firmly decided; sacrifice=giving up something valuable; memorable=worth remembering; cheering=calling out in approval; mangrove=a tree that grows in coastal wetlands; crocodiles=large reptiles living near water; footprints=marks left by feet; thrilling=very exciting`;
  const storyWords=`elephants=large mammals with trunks; tiger=a large striped wild cat; exciting=causing eager interest; noon=the middle of the day; uniform=special clothing worn by members of a group; tightly=with a firm hold; beating=making a repeated rhythmic movement; unknown=not familiar; afraid=feeling fear; beginning=the first part of something; fort=a strong defensive building; tomb=a place where a person is buried; mosque=a place of Muslim worship; domes=rounded roofs; museum=a place where objects of historical interest are displayed; governor=an official who governs an area; coins=small metal pieces of money; paintings=pictures made with paint; period=a particular span of time; whistle=a high sound made by blowing air; courage=the ability to face difficulty; finishing=coming to the end of an activity; proud=pleased with an achievement; cricket=a game played with a bat and ball; difficult=requiring effort; explains=makes an idea clear; together=in the company of others`;
  const sharedWords=(extraVocabulary+"; "+foundationVocabulary+"; "+storyWords).split("; ").map(x=>x.split("="));

  const storyTitles = new Set([
    "July Revolution 2024",
    "A Memorable Day in My College Life", "A Train Journey I Will Never Forget"
  ]);
  const roleNames = {P:"Point", E:"Explanation", I:"Illustration", L:"Link"};
  const focusedHscTasks = [
    "Introduce the topic and the two connected ideas you will develop.",
    "State the first main idea precisely.",
    "Explain how or why the first idea matters.",
    "Illustrate the explanation with a concrete example.",
    "Connect the example to the central focus and prepare the next idea.",
    "Introduce a distinct second idea that advances the discussion.",
    "Explain the mechanism or consequence of the second idea.",
    "Add a new layer of reasoning or clarify the conditions under which it matters.",
    "Give a concrete example that demonstrates the second explanation.",
    "Link the example back to the paragraph's central focus.",
    "Conclude by bringing the two ideas together."
  ];
  const teaStallTasks = [
    "Introduce the setting and its central impression.",
    "Introduce the sensory appeal of the stall.",
    "Explain why the setting offers relief to city dwellers.",
    "Illustrate the sounds and aromas of the stall.",
    "Add a concrete visual detail of customers at the stall.",
    "Connect the sensory experience to the seller's livelihood.",
    "Introduce the stall's social role.",
    "Explain why people from different occupations converse here.",
    "Illustrate the exchange of news and opinions.",
    "Link these conversations to community trust.",
    "Close with the stall's significance in urban life."
  ];
  const storyPaths = {
    "July Revolution 2024": ["TPEIEELPEIELC",
      ["Opening","Origins","Demands","Gatherings","Escalation","Communication","Turning point","Participation","Context","Outcome","Aftermath","Human impact","Reflection"]],
    "A Memorable Day in My College Life": ["TPEILPEEIELC",
      ["Opening","Setting","Complication","Turning point","Development","Setting","Development","Challenge","Resolution","Resolution","Reflection","Reflection"]],
    "A Train Journey I Will Never Forget": ["TPEILPEEIELC",
      ["Opening","Setting","Departure","Encounter","Development","Story within the journey","Reflection","Pause","Approach","Resolution","Farewell","Reflection"]]
  };
  const problemPath = [
    ["Topic","Introduce the central problem."],
    ["Problem in practice","Describe what the problem looks like in everyday life."],
    ["Cause 1 · P","Identify the first cause of the problem."],
    ["Cause 1 · E","Explain how the first cause contributes to the problem."],
    ["Cause 1 · I","Illustrate the first cause with a concrete example."],
    ["Cause 2 · P","Identify a distinct second cause."],
    ["Cause 2 · E","Explain how the second cause contributes to the problem."],
    ["Cause 2 · I","Illustrate the second cause with a concrete example."],
    ["Solution 1 · P","Introduce a response to the problem."],
    ["Solution 1 · E","Explain how the first solution addresses a cause."],
    ["Solution 1 · I","Show the first solution in practice."],
    ["Solution 2 · P","Introduce a distinct second response."],
    ["Solution 2 · E","Explain how the second solution works."],
    ["Solution 2 · I","Show the second solution in practice."],
    ["Conclusion","Bring the causes and responses back to the central issue."]
  ];
  const containsWord = (text, word) => new RegExp("\\b"+word.replace(/[.*+?^${}()|[\]\\]/g,"\\$&")+"\\b","i").test(text);
  const cueFor = sentence => {
    const words=sentence.split(/\s+/);
    return words.slice(0,Math.min(7,words.length)).join(" ").replace(/[.,;:]$/,"")+(words.length>7?"…":"");
  };
  function youngerFlow(m) {
    const cues=m.s.map(s=>cueFor(s[1]));
    m.flow=m.s.map((s,i)=>{
      const match=s[0].match(/Idea ([AB]).*?(Point|Explain|Illustrate|Link)/i);
      const stage=match?match[1]+" · "+({point:"P — Point",explain:"E — Explanation",illustrate:"I — Illustration",link:"L — Link"}[match[2].toLowerCase()]):s[0];
      const connection=i?"Move from “"+cues[i-1]+"” to “"+cues[i]+"”.":"Open with the topic or setting.";
      return {stage,cue:cues[i],task:s[2],connection,next:cues[i+1]||null};
    });
    m.s=m.s.map((s,i)=>[m.flow[i].stage+" · "+cues[i],s[1],m.flow[i].connection+" "+m.flow[i].task]);
  }
  const revisedParagraphs=new Set([
    "9|July Revolution 2024","9|Artificial Intelligence","11|Artificial Intelligence",
    "9|Global Warming","9|Tree Plantation","9|A Book Fair","9|Metro Rail",
    "9|The Importance of Learning English","11|Importance of Learning English",
    "9|Traffic Jam in Dhaka","11|Qualities of a Good Citizen","9|Corruption","11|Corruption"
  ]);
  for(const m of MODELS) {
    const key=m.c+"|"+m.t, source=LEVEL_MODELS[key], originalWords=m.v.slice();
    if(source) {
      const descriptiveRevision=key==="9|A Rainy Day" || key==="9|A School Magazine";
      if(descriptiveRevision) m.g="Descriptive";
      const sentences=source.trim().split("\n");
      const story=storyTitles.has(m.t);
      const teaStall=key==="9|A Tea Stall";
      const focusedHsc=m.c==="11" && !story && !teaStall;
      const problem=m.g==="Problem & Solution" && !focusedHsc;
      if(problem && sentences.length!==problemPath.length) throw Error("Invalid problem path: "+key);
      if(story && m.c==="9" && m.t!=="July Revolution 2024") m.g="Narrative";
      const codes=teaStall?["T","P","E","I","I","L","P","E","I","L","C"]:
        focusedHsc?["T","P","E","I","L","P","E","E","I","L","C"]:
        descriptiveRevision || m.t==="Artificial Intelligence" || key==="9|Early Rising"?["T","P","E","I","L","P","E","I","L","C"]:["T","P","E",...Array(Math.max(0,sentences.length-12)).fill("E"),"E","I","L","P","E","E","I","L","C"];
      if(focusedHsc && sentences.length!==codes.length) throw Error("Invalid focused HSC path: "+key);
      const storyPath=story?storyPaths[m.t]:null;
      if(storyPath && (storyPath[0].length!==sentences.length || storyPath[1].length!==sentences.length))
        throw Error("Invalid story path: "+key);
      if(storyPath) codes.splice(0,codes.length,...storyPath[0]);
      const cues=sentences.map(cueFor);
      m.revision=teaStall?"ssc-tea-stall-v1":focusedHsc?"hsc-focused-writing-v9":key==="9|Early Rising"?"level-writing-v8":descriptiveRevision?"descriptive-writing-v6":revisedParagraphs.has(key)?"level-writing-v5":"level-writing-v4";
      m.flow=sentences.map((sentence,i)=>{
        const code=codes[i], group=i<=codes.indexOf("L")?"A":"B";
        let stage,task;
        if(problem) [stage,task]=problemPath[i];
        else if(i===0) {stage="Topic";task=story?"Establish the setting and situation.":"Introduce the topic and central focus.";}
        else if(i===sentences.length-1) {stage="Terminator";task=story?"Close with the outcome or lasting impression.":"Return to the central focus.";}
        else {
          stage=group+" · "+code+" — "+roleNames[code]+(storyPath?" · "+storyPath[1][i]:"");
          task=teaStall?teaStallTasks[i]:focusedHsc?focusedHscTasks[i]:story?({P:"Advance the story with the next event or situation.",E:"Develop the circumstances, consequences or response.",I:"Give a concrete detail of the scene.",L:"Connect this part of the story to its developing meaning."}[code]):
            ({P:"Introduce the main idea for this part.",E:"Explain how or why the idea matters.",I:"Make the idea concrete with a relevant detail or example.",L:"Connect the developed idea to the paragraph's focus."}[code]);
        }
        const connection=i?"Connect “"+cues[i-1]+"” with “"+cues[i]+"”.":"The opening establishes “"+cues[0]+"”.";
        return {stage,cue:cues[i],task,connection,next:cues[i+1]||null};
      });
      m.s=sentences.map((sentence,i)=>[m.flow[i].stage+" · "+cues[i],sentence,m.flow[i].connection+" "+m.flow[i].task]);
      m.a=problem?"Topic → Problem in practice → Causes 1 and 2 (P–E–I) → Solutions 1 and 2 (P–E–I) → Conclusion":
        story?"Story arc with P–E–I–L development":"Topic → A: P–E–I–L → B: P–E–I–L → Terminator";
      const text=sentences.join(" ");
      m.conn=[...new Set((text.match(/\b(because|although|while|when|if|also|yet|for example|for instance|similarly)\b/gi)||[]).map(x=>x.toLowerCase()))].join(" • ")||"Connections are carried by the ideas.";
      const lengths=sentences.map(s=>s.split(/\s+/).length);
      m.vari="Sentence lengths range from "+Math.min(...lengths)+" to "+Math.max(...lengths)+" words.";
    } else {
      if(["9","11"].includes(m.c)) throw Error("Missing revised model: "+key);
      youngerFlow(m);
    }
    const text=m.s.map(s=>s[1]).join(" "), seen=new Set();
    const glossary=(glossaries[key]||"").split("; ").filter(Boolean).map(x=>x.split("="));
    m.v=[...glossary,...originalWords,...sharedWords].filter(([w,d])=>{
      if(!w||!d||/\s/.test(w)||seen.has(w.toLowerCase())||!containsWord(text,w)) return false;
      seen.add(w.toLowerCase());return true;
    }).slice(0,5);
    m.w=text.trim().split(/\s+/).length;
    m.avg=(m.w/m.s.length).toFixed(1);
  }
  renderAll();
})();

// Load the model-view study tools in order for both local files and hosted pages.
if (typeof document !== "undefined" && document.currentScript?.src && document.head) {
  const base = document.currentScript.src;
  const stylesheet = document.createElement("link");
  stylesheet.rel = "stylesheet";
  stylesheet.href = new URL("study-enhancements.css", base).href;
  document.head.appendChild(stylesheet);
  const files = ["study-translations.js", "study-translations-upper.js", "study-translations-eight.js",
    "study-lexicon.js", "study-model-resources.js", "study-vocabulary.js", "study-plain-words.js", "study-paraphrases.js", "study-examples.js",
    "study-language.js", "study-enhancements.js", "study-live.js"];
  const load = () => {
    const file = files.shift();
    if (!file) return;
    const script = document.createElement("script");
    script.src = new URL(file, base).href;
    script.onload = load;
    script.onerror = () => console.warn("Unable to load study tool:", file);
    document.head.appendChild(script);
  };
  load();
}
