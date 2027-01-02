---
sources:
  - gwf-2014-how-autocratic-regimes-ended-codes           # 1
  - gwf-2014-coerced-breakdowns-rarely-bring-democracy    # 2
  - owid-2026-vdem-regime-type-by-country-and-year        # 3
  - ucdp-2026-armed-conflict-intensity                    # 4
figure:
  kind: barChart
  title: How often did a lasting democracy replace a fallen dictatorship?
  subtitle: 211 dictatorships that fell 1946–2010, by how they fell
  description: >-
    For each way a dictatorship fell, the share followed by a democracy that lasted, with no civil war in the next ten years. Each row opens to say, for every country, what happened and what the result was.
  valueLabel: '% followed by a lasting democracy'
  categoryLabel: How the dictatorship fell
  format: {unit: percent, decimals: 0}
  domainMax: 100
  sort: value
  sources: [1, 3, 4]
  valuesFrom: 'Steelview count from GWF Autocratic Regimes 1.2 (GWFtscs: gwf_fail_type, gwf_fail_subsregime), V-Dem Regimes of the World via Our World in Data (political-regime.csv, to 2025) and the UCDP/PRIO Armed Conflict Dataset 26.1'
  note: >-
    Derived, not published. A lasting democracy passes four tests: Geddes, Wright and Frantz code the next government as a democracy; they record no new dictatorship in the next ten years; V-Dem rates the country a democracy in every year from the fifth to the tenth; and UCDP records no civil war there in those ten years. A civil war is a conflict inside the country with at least 1,000 battle deaths in a year.
    Each dictatorship is counted once, in the last year the first dataset gives it, which is the year shown. "Election or reform by insiders" joins three of its categories: insiders changed the rules, the ruling side lost an election, or it did not stand in one. East Germany, which joined West Germany, and Czechoslovakia, which split into two countries, are counted as lasting democracies.
    The one-line summary of each case is ours, with its names and dates checked against Wikipedia.
    Left out: 7 cases where a new leader changed the regime from inside without its falling, and 5 where the state itself ended.
  items:
    - label: 'Election or reform by insiders'
      value: 35
      detail: '24 of 69 were followed by a lasting democracy.'
      cases:
        - heading: 'Lasting democracy'
          cases:
            - {name: 'Costa Rica 1949', text: 'José Figueres, who had won a short civil war, handed power to the elected president. Otilio Ulate took office, and democracy has lasted.'}
            - {name: 'Greece 1974', text: 'The colonels'' junta collapsed after its coup in Cyprus led Turkey to invade. Konstantinos Karamanlis returned and won an election that November.'}
            - {name: 'Spain 1976', text: 'After Francisco Franco died, King Juan Carlos and Adolfo Suárez got parliament to vote for reform. Free elections were held in 1977, and democracy has lasted.'}
            - {name: 'Dominican Republic 1978', text: 'Joaquín Balaguer lost an election after 12 years in power. Antonio Guzmán took office, the first peaceful handover to an opposition party.'}
            - {name: 'Ecuador 1979', text: 'The military government held an election. Jaime Roldós won, and took office in August 1979.'}
            - {name: 'Argentina 1983', text: 'Defeat in the Falklands War discredited the junta, which called an election. Raúl Alfonsín won, and democracy has lasted.'}
            - {name: 'Uruguay 1984', text: 'The military negotiated its exit and held an election. Julio María Sanguinetti won, and democracy has lasted.'}
            - {name: 'Brazil 1985', text: 'The opposition candidate Tancredo Neves won the presidency in an electoral college. He died before taking office, and José Sarney led the return to democracy.'}
            - {name: 'Chile 1989', text: 'Augusto Pinochet lost a referendum on staying in power, and an election followed. Patricio Aylwin won, and democracy has lasted.'}
            - {name: 'Poland 1989', text: 'Solidarity won almost every seat it was allowed to contest. Tadeusz Mazowiecki led the first non-Communist government in the Eastern Bloc.'}
            - {name: 'Bulgaria 1990', text: 'The Communist Party removed Todor Zhivkov and agreed to free elections. Zhelyu Zhelev, from the opposition, became president in 1990.'}
            - {name: 'East Germany 1990', text: 'After mass protests opened the Berlin Wall, the Communists lost a free election. East Germany joined democratic West Germany that October.'}
            - {name: 'Hungary 1990', text: 'The Communists negotiated free elections, and lost. József Antall led the first elected government.'}
            - {name: 'Nicaragua 1990', text: 'The Sandinistas lost an election, after years of war with US-backed Contra rebels. Violeta Chamorro became president.'}
            - {name: 'Mongolia 1993', text: 'The former Communists'' candidate lost the first direct presidential election. Punsalmaagiin Ochirbat became president, and democracy has lasted.'}
            - {name: 'Paraguay 1993', text: 'After a 1989 coup removed Alfredo Stroessner, the ruling party opened up elections. Juan Carlos Wasmosy became the first civilian president in decades.'}
            - {name: 'El Salvador 1994', text: 'A 1992 peace deal ended the civil war and let the former rebels stand. All sides took part in the 1994 election.'}
            - {name: 'South Africa 1994', text: 'The white-minority government negotiated an end to apartheid. Nelson Mandela won the first election open to all races.'}
            - {name: 'Indonesia 1999', text: 'Protests forced out Suharto in 1998, and his party lost the election of 1999. Abdurrahman Wahid became president, and democracy has lasted.'}
            - {name: 'Ghana 2000', text: 'Jerry Rawlings stepped down, and his party''s candidate lost. John Kufuor became president.'}
            - {name: 'Mexico 2000', text: 'The Institutional Revolutionary Party lost the presidency after 71 years. Vicente Fox took office.'}
            - {name: 'Peru 2000', text: 'A bribery scandal brought down President Alberto Fujimori. Alejandro Toledo won a free election in 2001.'}
            - {name: 'Senegal 2000', text: 'Abdou Diouf lost an election, ending 40 years of Socialist Party rule. Abdoulaye Wade became president.'}
            - {name: 'Taiwan 2000', text: 'The Kuomintang lost the presidency after more than 50 years in power. Chen Shui-bian took office.'}
        - heading: 'Democracy that was weak or didn''t last'
          cases:
            - {name: 'Argentina 1946', text: 'The military government held an election. Juan Perón won, and grew more authoritarian from 1951. V-Dem rated it undemocratic in all of the next ten years.'}
            - {name: 'Syria 1947', text: 'The country held an election as the ruling National Bloc split. An elected parliament lasted until a coup in 1949.'}
            - {name: 'Turkey 1950', text: 'The Republican People''s Party, in power since 1923, lost a free election. Adnan Menderes took office. The army overthrew him in 1960.'}
            - {name: 'Panama 1955', text: 'President José Antonio Remón was assassinated. Civilian presidents were elected until a coup in 1968.'}
            - {name: 'Peru 1956', text: 'General Manuel Odría allowed an election, and his side lost. Manuel Prado became president. V-Dem rated it undemocratic in all of the next ten years.'}
            - {name: 'Colombia 1958', text: 'After Gustavo Rojas Pinilla fell, a junta held an election. Alberto Lleras Camargo took office, under a deal by which two parties took turns in power. V-Dem rated it undemocratic in all of the next ten years.'}
            - {name: 'Turkey 1961', text: 'The military committee held an election. İsmet İnönü led a coalition government. V-Dem rated it undemocratic in five of the next ten years.'}
            - {name: 'Peru 1963', text: 'The military junta held an election. Fernando Belaúnde won. The army overthrew him in 1968.'}
            - {name: 'Ghana 1969', text: 'The military government held an election. Kofi Busia won. The army overthrew him in 1972.'}
            - {name: 'Benin 1970', text: 'The army cancelled a disputed election, and handed power to three civilian rivals. They took turns as president until Mathieu Kérékou''s coup in 1972.'}
            - {name: 'Argentina 1973', text: 'The military government held an election. Juan Perón''s party won. The army took over again in 1976.'}
            - {name: 'Bolivia 1979', text: 'Hugo Banzer stepped down, and elections were held after more coups. Congress chose an interim president, Wálter Guevara. A coup removed him within months.'}
            - {name: 'Ghana 1979', text: 'Junior officers led by Jerry Rawlings ousted the junta and let an election go ahead. Hilla Limann won. Rawlings overthrew him in 1981.'}
            - {name: 'Nigeria 1979', text: 'General Olusegun Obasanjo''s government held an election. Shehu Shagari won. The army overthrew him in 1983.'}
            - {name: 'Honduras 1981', text: 'The military government held an election. Roberto Suazo Córdova won. V-Dem rated it undemocratic in all of the next ten years.'}
            - {name: 'Pakistan 1988', text: 'General Zia-ul-Haq died in a plane crash, and an election followed. Benazir Bhutto became prime minister. V-Dem rated it undemocratic in all of the next ten years.'}
            - {name: 'Thailand 1988', text: 'After an election, Prem Tinsulanonda declined to stay on as prime minister. Chatichai Choonhavan led an elected government until a 1991 coup.'}
            - {name: 'Haiti 1990', text: 'Protests drove out General Prosper Avril. Jean-Bertrand Aristide won an election that December. The army ousted him in 1991.'}
            - {name: 'Nepal 1991', text: 'Protests in 1990 made King Birendra accept elections. The Nepali Congress won in 1991. The king took back power in 2002.'}
            - {name: 'Zambia 1991', text: 'Kenneth Kaunda allowed other parties to stand, and lost by a landslide. Frederick Chiluba became president. V-Dem rated it undemocratic in all of the next ten years.'}
            - {name: 'Central African Republic 1993', text: 'General André Kolingba lost an election. Ange-Félix Patassé became president. François Bozizé overthrew him in 2003.'}
            - {name: 'Lesotho 1993', text: 'The military government held an election. Ntsu Mokhehle became prime minister. V-Dem rated it undemocratic in nine of the next ten years.'}
            - {name: 'Madagascar 1993', text: 'After mass protests, Didier Ratsiraka lost an election. Albert Zafy became president. V-Dem rated it undemocratic in four of the next ten years.'}
            - {name: 'Malawi 1994', text: 'Hastings Banda lost an election, after a referendum ended one-party rule. Bakili Muluzi became president. V-Dem rated it undemocratic in five of the next ten years.'}
            - {name: 'Niger 1999', text: 'Soldiers killed President Ibrahim Baré Maïnassara, and then held an election. Mamadou Tandja won. V-Dem rated it undemocratic in one of the next ten years.'}
            - {name: 'Nigeria 1999', text: 'After Sani Abacha died, his successor, Abdulsalami Abubakar, held an election. Olusegun Obasanjo won, and civilian rule has lasted. V-Dem rated it undemocratic in all of the next ten years.'}
            - {name: 'Kenya 2002', text: 'Daniel arap Moi stepped down, and his chosen successor lost. Mwai Kibaki became president. V-Dem rated it undemocratic in six of the next ten years.'}
            - {name: 'Burundi 2003', text: 'Pierre Buyoya handed over the presidency under a peace deal. Domitien Ndayizeye led a transition to elections in 2005. V-Dem rated it undemocratic in all of the next ten years.'}
            - {name: 'Mauritania 2007', text: 'The military council held an election. Sidi Ould Cheikh Abdallahi won. The army overthrew him in 2008.'}
            - {name: 'Thailand 2007', text: 'The generals held an election, and allies of the man they had ousted, Thaksin Shinawatra, won. Samak Sundaravej became prime minister. V-Dem rated it undemocratic in all of the next ten years.'}
            - {name: 'Bangladesh 2008', text: 'An army-backed caretaker government held an election. Sheikh Hasina won by a landslide. V-Dem rated it undemocratic in all of the next ten years.'}
            - {name: 'Guinea 2010', text: 'After Moussa Dadis Camara was shot, General Sékouba Konaté agreed to hold an election. Alpha Condé won in 2010. V-Dem rated it undemocratic in all of the next ten years.'}
        - heading: 'Another dictatorship'
          cases:
            - {name: 'Guatemala 1958', text: 'After President Carlos Castillo Armas was assassinated, Miguel Ydígoras Fuentes won an election. Ydígoras ruled until a coup in 1963.'}
            - {name: 'Guatemala 1966', text: 'The military government let a civilian, Julio César Méndez Montenegro, win an election. The army kept real power.'}
            - {name: 'Honduras 1971', text: 'General Oswaldo López Arellano allowed an election, and Ramón Ernesto Cruz won. López Arellano took back power in 1972.'}
            - {name: 'Guatemala 1985', text: 'The military government held an election. Vinicio Cerezo won, but the army kept much of its power during the civil war.'}
            - {name: 'Belarus 1994', text: 'The prime minister, Vyacheslav Kebich, lost the first presidential election. The winner, Alexander Lukashenko, has ruled since.'}
        - heading: 'Civil war, or no working government'
          cases:
            - {name: 'Myanmar 1960', text: 'General Ne Win''s caretaker government held an election. U Nu won. Ne Win seized power in 1962. By 1961 there was civil war.'}
            - {name: 'Peru 1980', text: 'The military government held an election. Fernando Belaúnde won, 12 years after the army had ousted him. By 1983 there was civil war.'}
            - {name: 'Turkey 1983', text: 'The generals held an election, and the party they favoured lost. Turgut Özal became prime minister. By 1992 there was civil war.'}
            - {name: 'Sudan 1986', text: 'The army held an election a year after ousting Gaafar Nimeiry. Sadiq al-Mahdi won. Omar al-Bashir overthrew him in 1989. By 1987 there was civil war.'}
            - {name: 'Burundi 1993', text: 'Major Pierre Buyoya lost the first free presidential election. Melchior Ndadaye took office, but soldiers killed him within months, and civil war followed.'}
            - {name: 'Sri Lanka 1994', text: 'The United National Party lost power after 17 years. Chandrika Kumaratunga became president. By 1995 there was civil war.'}
            - {name: 'Sierra Leone 1996', text: 'The junta held an election during the civil war. Ahmad Tejan Kabbah won. A coup ousted him in 1997.'}
            - {name: 'Pakistan 2008', text: 'Pervez Musharraf resigned to avoid impeachment after his allies lost an election. Elected governments followed. By 2009 there was civil war.'}
    - label: 'Popular uprising'
      value: 24
      detail: '9 of 38 were followed by a lasting democracy.'
      cases:
        - heading: 'Lasting democracy'
          cases:
            - {name: 'Venezuela 1958', text: 'A military revolt and a general strike drove out Marcos Pérez Jiménez. Rómulo Betancourt won a free election that year.'}
            - {name: 'Bolivia 1982', text: 'Strikes and protests forced the military to give up power. Hernán Siles Zuazo, winner of the 1980 election, became president.'}
            - {name: 'South Korea 1987', text: 'Mass protests forced Chun Doo-hwan''s government to accept direct elections. Democracy, which has lasted.'}
            - {name: 'Czechoslovakia 1989', text: 'Mass protests ended Communist rule. Václav Havel became president, and free elections were held in 1990.'}
            - {name: 'Romania 1989', text: 'An uprising toppled Nicolae Ceaușescu, who was shot. Ion Iliescu won elections in 1990, and democracy took hold.'}
            - {name: 'Bangladesh 1990', text: 'Mass protests forced out Hussain Muhammad Ershad. Khaleda Zia won a free election in 1991.'}
            - {name: 'Benin 1990', text: 'Protests and strikes led Mathieu Kérékou to call a national conference, which took over. Nicéphore Soglo won a free election in 1991.'}
            - {name: 'Mali 1991', text: 'After troops fired on protesters, officers arrested Moussa Traoré. Alpha Oumar Konaré won an election in 1992.'}
            - {name: 'Serbia 2000', text: 'Mass protests drove out Slobodan Milošević when he refused to accept election defeat. Vojislav Koštunica became president, and democracy followed.'}
        - heading: 'Democracy that was weak or didn''t last'
          cases:
            - {name: 'Haiti 1946', text: 'Protests and strikes drove out President Élie Lescot. Dumarsais Estimé was elected by parliament. The army ousted him in 1950.'}
            - {name: 'South Korea 1960', text: 'Student-led protests forced out President Syngman Rhee. A parliamentary democracy lasted until Park Chung Hee''s coup in 1961.'}
            - {name: 'Ecuador 1966', text: 'A general strike and student protests drove out the military junta. Civilian government returned, and José María Velasco Ibarra won the 1968 election. V-Dem rated it undemocratic in all of the next ten years.'}
            - {name: 'Thailand 1973', text: 'Mass student protests drove out Thanom Kittikachorn. Elected governments ruled until a coup in 1976.'}
            - {name: 'Albania 1991', text: 'Student protests and a general strike ended Communist rule. The opposition, led by Sali Berisha, won the 1992 election. V-Dem rated it undemocratic in all of the next ten years.'}
            - {name: 'Niger 1991', text: 'Strikes and protests made Ali Saibou accept a national conference. Mahamane Ousmane won an election in 1993. The army took over in 1996.'}
            - {name: 'Thailand 1992', text: 'Troops fired on mass protests, and General Suchinda Kraprayoon resigned. Chuan Leekpai became prime minister after an election that September. V-Dem rated it undemocratic in five of the next ten years.'}
            - {name: 'Georgia 2003', text: 'Protests over a rigged election made Eduard Shevardnadze resign. Mikheil Saakashvili won an election in 2004. V-Dem rated it undemocratic in four of the next ten years.'}
            - {name: 'Nepal 2006', text: 'Mass protests made King Gyanendra restore parliament. The civil war ended, and Nepal became a republic in 2008. V-Dem rated it undemocratic in four of the next ten years.'}
        - heading: 'Another dictatorship'
          cases:
            - {name: 'Bolivia 1946', text: 'A crowd stormed the palace and lynched President Gualberto Villarroel. Conservative parties ruled until 1951, with most Bolivians unable to vote.'}
            - {name: 'Haiti 1956', text: 'Strikes and protests drove out President Paul Magloire. François Duvalier took power in 1957, and his family ruled until 1986.'}
            - {name: 'Benin 1963', text: 'After strikes and riots, army chief Christophe Soglo removed President Hubert Maga. Civilian leaders shared power uneasily until Soglo took over in 1965.'}
            - {name: 'Congo-Brazzaville 1963', text: 'Three days of protest drove out President Fulbert Youlou. Alphonse Massamba-Débat set up a one-party state.'}
            - {name: 'Burkina Faso 1966', text: 'A general strike brought down President Maurice Yaméogo. Army chief Sangoulé Lamizana ruled until 1980.'}
            - {name: 'Madagascar 1972', text: 'Protests made President Philibert Tsiranana hand power to the army. Military rulers followed, and Didier Ratsiraka took over in 1975.'}
            - {name: 'Haiti 1986', text: 'Protests drove out Jean-Claude Duvalier, who left on a US plane. General Henri Namphy led a military government.'}
            - {name: 'Armenia 1998', text: 'His own ministers forced out President Levon Ter-Petrosyan over a peace plan for Karabakh. Robert Kocharyan won a disputed election and ruled until 2008.'}
            - {name: 'Ivory Coast 2000', text: 'Street protests drove out General Robert Guéï when he claimed to have won an election. Laurent Gbagbo took office, and civil war began in 2002.'}
            - {name: 'Kyrgyzstan 2005', text: 'Protesters stormed the government buildings, and President Askar Akayev fled. Kurmanbek Bakiyev took over and ruled in much the same way.'}
            - {name: 'Kyrgyzstan 2010', text: 'A violent uprising drove out President Kurmanbek Bakiyev. An unelected interim government under Roza Otunbayeva took over, and elections followed.'}
        - heading: 'Civil war, or no working government'
          cases:
            - {name: 'Sudan 1964', text: 'Strikes and protests made General Ibrahim Abboud step down. Elections were held in 1965. The army took over again in 1969. By 1965 there was civil war.'}
            - {name: 'Pakistan 1971', text: 'After protests in 1968–69 and defeat by India in 1971, General Yahya Khan gave up power. Zulfikar Ali Bhutto, whose party had won the 1970 election in the west, took over. By 1974 there was civil war.'}
            - {name: 'Ethiopia 1974', text: 'After strikes and mutinies, army officers deposed Emperor Haile Selassie. A military regime, the Derg, ruled until 1991. By 1975 there was civil war.'}
            - {name: 'Iran 1979', text: 'Mass protests and strikes drove out the Shah. Ayatollah Khomeini set up the Islamic Republic. By 1980 there was civil war.'}
            - {name: 'Sudan 1985', text: 'Strikes and protests over prices led the army to remove Gaafar Nimeiry. The army ruled for a year, then held elections. By 1986 there was civil war.'}
            - {name: 'Philippines 1986', text: 'Mass protests and an army mutiny drove out Ferdinand Marcos. Corazon Aquino became president, and democracy was restored. By 1987 there was civil war.'}
            - {name: 'Myanmar 1988', text: 'A nationwide uprising forced out Ne Win. The army crushed the protests and ruled directly. By 1989 there was civil war.'}
            - {name: 'Congo-Brazzaville 1991', text: 'Protests and strikes made Denis Sassou Nguesso accept a national conference. Pascal Lissouba won an election in 1992. Sassou Nguesso retook power in a 1997 civil war.'}
            - {name: 'Azerbaijan 1992', text: 'The Popular Front drove out President Ayaz Mutallibov after defeats in Karabakh. Abulfaz Elchibey won an election. Heydar Aliyev replaced him in 1993. By 1993 there was civil war.'}
    - label: 'Foreign force'
      value: 10
      detail: '1 of 10 was followed by a lasting democracy.'
      cases:
        - heading: 'Lasting democracy'
          cases:
            - {name: 'Panama 1989', text: 'The US invaded and captured Manuel Noriega. Guillermo Endara, who had won the annulled 1989 election, became president.'}
        - heading: 'Democracy that was weak or didn''t last'
          cases:
            - {name: 'Haiti 1994', text: 'The military rulers gave way as a US invasion force was in the air. The elected president, Jean-Bertrand Aristide, was restored. V-Dem rated it undemocratic in all of the next ten years.'}
        - heading: 'Another dictatorship'
          cases:
            - {name: 'Cambodia 1979', text: 'Vietnam invaded and drove out the Khmer Rouge. Vietnam installed a one-party government, and occupied Cambodia until 1989.'}
            - {name: 'Central African Republic 1979', text: 'French troops deposed Emperor Jean-Bédel Bokassa while he was abroad. France reinstated David Dacko, who was overthrown in 1981.'}
        - heading: 'Civil war, or no working government'
          cases:
            - {name: 'Laos 1962', text: 'The US and others pressed a right-wing government into a coalition, after its troops were routed. A neutral coalition was agreed at Geneva, but civil war soon resumed.'}
            - {name: 'Uganda 1979', text: 'Tanzania invaded with Ugandan exiles, and drove out Idi Amin. Milton Obote returned to power in a disputed 1980 election, and civil war followed.'}
            - {name: 'El Salvador 1982', text: 'With the US backing the government in a civil war, a junta gave way to an elected assembly. The army stayed dominant, and the civil war went on until 1992.'}
            - {name: 'Sierra Leone 1998', text: 'Nigerian-led troops drove a military junta out of Freetown. The elected president, Ahmad Tejan Kabbah, was restored. The civil war lasted until 2002.'}
            - {name: 'Afghanistan 2001', text: 'A US-led coalition and the Northern Alliance drove out the Taliban. Foreign troops stayed for 20 years, and the Taliban took power again in 2021. By 2005 there was civil war.'}
            - {name: 'Iraq 2003', text: 'A US-led coalition invaded and toppled Saddam Hussein. The US occupied Iraq, and years of insurgency and civil war followed.'}
    - label: 'Civil war or insurgency'
      value: 6
      detail: '1 of 17 was followed by a lasting democracy.'
      cases:
        - heading: 'Lasting democracy'
          cases:
            - {name: 'Liberia 2003', text: 'Charles Taylor resigned as rebels besieged Monrovia. After a transition, Ellen Johnson Sirleaf won the 2005 election.'}
        - heading: 'Democracy that was weak or didn''t last'
          cases:
            - {name: 'Guinea-Bissau 1999', text: 'A rebel army faction drove out President João Bernardo Vieira after 11 months of war. Kumba Ialá won an election in 2000. V-Dem rated it undemocratic in all of the next ten years.'}
            - {name: 'Haiti 2004', text: 'Rebels closed in on the capital, and President Jean-Bertrand Aristide left on a US plane. René Préval won an election in 2006. V-Dem rated it undemocratic in all of the next ten years.'}
        - heading: 'Another dictatorship'
          cases:
            - {name: 'Nepal 1951', text: 'An uprising backed by India ended a century of rule by the Rana family. King Tribhuvan regained power. Later kings ruled directly.'}
            - {name: 'Bolivia 1952', text: 'Armed miners and police defeated the army in three days of fighting. The victorious MNR party became the dominant ruler until 1964.'}
            - {name: 'Cuba 1959', text: 'Fidel Castro''s guerrillas drove out Fulgencio Batista. Castro set up a one-party communist state.'}
            - {name: 'Dominican Republic 1965', text: 'A revolt to restore Juan Bosch became a civil war, and US troops landed. Joaquín Balaguer won the 1966 election and ruled for 12 years.'}
            - {name: 'Ethiopia 1991', text: 'Rebels led by the TPLF drove out Mengistu Haile Mariam. The rebel coalition, the EPRDF, ruled until 2019.'}
        - heading: 'Civil war, or no working government'
          cases:
            - {name: 'Cambodia 1975', text: 'The Khmer Rouge took Phnom Penh after five years of civil war. Pol Pot''s regime killed between 1.5 and 2 million people.'}
            - {name: 'Chad 1979', text: 'Rebel armies fought their way into N''Djamena, and Félix Malloum stepped down. Rival factions fought on. Hissène Habré won power in 1982. By 1980 there was civil war.'}
            - {name: 'Nicaragua 1979', text: 'The Sandinista rebels ended four decades of rule by the Somoza family. The Sandinistas ruled, and lost an election in 1990. By 1983 there was civil war.'}
            - {name: 'Chad 1990', text: 'Idriss Déby''s rebels drove out Hissène Habré. Déby ruled until he was killed in 2021. By 2000 there was civil war.'}
            - {name: 'Liberia 1990', text: 'Rebels captured and killed President Samuel Doe. Civil war went on until 1996, with no government in control.'}
            - {name: 'Somalia 1991', text: 'Clan militias drove out Siad Barre. The state collapsed, and civil war followed.'}
            - {name: 'Afghanistan 1992', text: 'Mujahideen rebels took over as President Najibullah''s government collapsed. Rebel factions fought each other, until the Taliban took Kabul in 1996. By 1993 there was civil war.'}
            - {name: 'Rwanda 1994', text: 'Paul Kagame''s rebels defeated the government that had carried out the genocide of the Tutsi. Kagame has held power since. By 1997 there was civil war.'}
            - {name: 'Congo-Kinshasa 1997', text: 'Laurent-Désiré Kabila''s rebels, backed by Rwanda and Uganda, drove out Mobutu Sese Seko. Kabila ruled until he was assassinated in 2001, and a second war began in 1998.'}
    - label: 'Military coup'
      value: 1
      detail: '1 of 77 was followed by a lasting democracy.'
      cases:
        - heading: 'Lasting democracy'
          cases:
            - {name: 'Portugal 1974', text: 'Officers tired of colonial wars overthrew the government of Marcelo Caetano. Free elections were held in 1975, and democracy lasted.'}
        - heading: 'Democracy that was weak or didn''t last'
          cases:
            - {name: 'Ecuador 1947', text: 'Defence minister Carlos Mancheno overthrew President José María Velasco Ibarra. Mancheno was himself ousted within days, and Galo Plaza won the 1948 election.'}
            - {name: 'Panama 1951', text: 'The National Police removed President Arnulfo Arias after street protests. Vice-president Alcibíades Arosemena took over, and an election followed in 1952. V-Dem rated it undemocratic in all of the next ten years.'}
            - {name: 'Syria 1954', text: 'An army revolt drove out Adib Shishakli. Parliament was restored and free elections were held in 1954. V-Dem rated it undemocratic in all of the next ten years.'}
            - {name: 'Honduras 1956', text: 'Officers removed Julio Lozano Díaz after a rigged election. A junta held elections, and Ramón Villeda Morales became president in 1957. V-Dem rated it undemocratic in all of the next ten years.'}
            - {name: 'Togo 1963', text: 'Soldiers killed President Sylvanus Olympio. Nicolas Grunitzky was made president and elected unopposed. The army removed him in 1967.'}
            - {name: 'Guinea-Bissau 2003', text: 'The army removed President Kumba Ialá. The army let a civilian government take over, and elections followed.'}
        - heading: 'Another dictatorship'
          cases:
            - {name: 'Thailand 1947', text: 'The army overthrew the civilian government allied with Pridi Banomyong. Field Marshal Phibun was back in power within months.'}
            - {name: 'El Salvador 1948', text: 'Young officers overthrew President Salvador Castaneda Castro. A junta took over, and Major Óscar Osorio became president in 1950.'}
            - {name: 'Paraguay 1948', text: 'Members of the ruling Colorado Party and the army deposed Higinio Morínigo. The Colorado Party ruled alone, through a run of short-lived presidents.'}
            - {name: 'Bolivia 1951', text: 'President Mamerto Urriolagoitía handed power to the army to keep election winner Víctor Paz Estenssoro out. A military junta under Hugo Ballivián ruled until the 1952 revolution.'}
            - {name: 'Syria 1951', text: 'Colonel Adib Shishakli, already powerful behind the scenes, seized full control. Shishakli ruled as dictator until 1954.'}
            - {name: 'Egypt 1952', text: 'The Free Officers forced out King Farouk. Gamal Abdel Nasser and the army built a one-party state.'}
            - {name: 'Colombia 1953', text: 'General Gustavo Rojas Pinilla ousted President Laureano Gómez during a civil war between the parties. Rojas Pinilla ruled as a military dictator until 1957.'}
            - {name: 'Paraguay 1954', text: 'General Alfredo Stroessner overthrew President Federico Chaves. Stroessner ruled for 35 years.'}
            - {name: 'Argentina 1955', text: 'The army and navy overthrew Juan Perón. A military government ruled and banned Perón''s party.'}
            - {name: 'Thailand 1957', text: 'Field Marshal Sarit Thanarat overthrew Phibun. Sarit and his allies ruled as military dictators until 1973.'}
            - {name: 'Argentina 1958', text: 'The military government handed over to Arturo Frondizi, elected with Perón''s party banned. The army kept a veto over civilian presidents, and deposed Frondizi in 1962.'}
            - {name: 'Pakistan 1958', text: 'President Iskander Mirza declared martial law, and General Ayub Khan then pushed him out. Ayub Khan ruled until 1969.'}
            - {name: 'Turkey 1960', text: 'Officers overthrew Prime Minister Adnan Menderes, who was later hanged. A military committee ruled until elections in 1961.'}
            - {name: 'Dominican Republic 1962', text: 'After dictator Rafael Trujillo was assassinated, a coup removed his stand-in, Joaquín Balaguer. A ruling council held power for a year. Juan Bosch then won a free election, but the army deposed him in 1963.'}
            - {name: 'Guatemala 1963', text: 'Defence minister Enrique Peralta Azurdia overthrew President Miguel Ydígoras Fuentes. Peralta ruled by decree until 1966.'}
            - {name: 'Syria 1963', text: 'Ba''athist officers seized power. The Ba''ath Party ruled until 2024.'}
            - {name: 'Bolivia 1964', text: 'General René Barrientos overthrew President Víctor Paz Estenssoro. Barrientos and other officers ruled.'}
            - {name: 'Benin 1965', text: 'Army chief Christophe Soglo took power from feuding civilian leaders. Soglo ruled until younger officers ousted him in 1967.'}
            - {name: 'Central African Republic 1965', text: 'Colonel Jean-Bédel Bokassa overthrew President David Dacko. Bokassa ruled until 1979 and crowned himself emperor.'}
            - {name: 'Argentina 1966', text: 'The army deposed President Arturo Illia. General Juan Carlos Onganía began seven years of military rule.'}
            - {name: 'Burundi 1966', text: 'King Mwambutsa was deposed by his son, with the army''s support. Prime Minister Michel Micombero abolished the monarchy that November and ruled until 1976.'}
            - {name: 'Ghana 1966', text: 'The army and police overthrew President Kwame Nkrumah while he was abroad. The military ruled until 1969.'}
            - {name: 'Benin 1967', text: 'Young officers led by Maurice Kouandété overthrew Christophe Soglo. The military stayed in control.'}
            - {name: 'North Yemen 1967', text: 'President Abdullah al-Sallal was overthrown while abroad. Abdul Rahman al-Iryani led a new unelected government.'}
            - {name: 'Congo-Brazzaville 1968', text: 'Captain Marien Ngouabi ousted President Alphonse Massamba-Débat. Ngouabi set up a one-party Marxist state.'}
            - {name: 'Mali 1968', text: 'Young officers overthrew President Modibo Keïta. Moussa Traoré ruled until 1991.'}
            - {name: 'Sierra Leone 1968', text: 'Junior soldiers overthrew the ruling junta, and restored Siaka Stevens, who had won the 1967 election. Stevens turned the country into a one-party state.'}
            - {name: 'Benin 1969', text: 'Officers led by Maurice Kouandété overthrew President Émile Derlin Zinsou. A military committee ran the country until 1970.'}
            - {name: 'Bolivia 1969', text: 'General Alfredo Ovando overthrew President Luis Adolfo Siles Salinas. Ovando and then General Juan José Torres ruled.'}
            - {name: 'Libya 1969', text: 'Muammar Gaddafi and young officers overthrew King Idris. Gaddafi ruled until 2011.'}
            - {name: 'Bolivia 1971', text: 'Colonel Hugo Banzer overthrew President Juan José Torres. Banzer ruled until 1978.'}
            - {name: 'Ecuador 1972', text: 'The army removed President José María Velasco Ibarra. General Guillermo Rodríguez Lara led a military government.'}
            - {name: 'Rwanda 1973', text: 'Defence minister Juvénal Habyarimana overthrew President Grégoire Kayibanda. Habyarimana ruled until 1994.'}
            - {name: 'Niger 1974', text: 'Lieutenant Colonel Seyni Kountché overthrew President Hamani Diori. Kountché ruled until he died in 1987.'}
            - {name: 'North Yemen 1974', text: 'Colonel Ibrahim al-Hamdi removed President Abdul Rahman al-Iryani. Military rulers followed. Hamdi was assassinated in 1977.'}
            - {name: 'Bangladesh 1975', text: 'Officers killed President Sheikh Mujibur Rahman and most of his family. After further coups, General Ziaur Rahman ruled.'}
            - {name: 'Pakistan 1977', text: 'General Zia-ul-Haq overthrew Prime Minister Zulfikar Ali Bhutto, who was later hanged. Zia ruled until he died in 1988.'}
            - {name: 'Mauritania 1978', text: 'Officers overthrew President Moktar Ould Daddah during the war in Western Sahara. A series of military rulers followed.'}
            - {name: 'Burkina Faso 1980', text: 'Colonel Saye Zerbo overthrew President Sangoulé Lamizana. Zerbo''s military government was itself overthrown in 1982.'}
            - {name: 'Guinea-Bissau 1980', text: 'Prime Minister João Bernardo Vieira overthrew President Luís Cabral. Vieira ruled until 1999.'}
            - {name: 'Liberia 1980', text: 'Sergeant Samuel Doe killed President William Tolbert. Doe ruled until rebels killed him in 1990.'}
            - {name: 'Central African Republic 1981', text: 'General André Kolingba removed President David Dacko. Kolingba ruled until he lost an election in 1993.'}
            - {name: 'Bangladesh 1982', text: 'General Hussain Muhammad Ershad overthrew President Abdus Sattar. Ershad ruled until protests forced him out in 1990.'}
            - {name: 'Burkina Faso 1982', text: 'Junior officers overthrew Saye Zerbo. Thomas Sankara took over in 1983.'}
            - {name: 'Panama 1982', text: 'After Omar Torrijos died in a plane crash, Colonel Florencio Flores was pushed out by fellow officers. Manuel Noriega took control in 1983.'}
            - {name: 'Guinea 1984', text: 'The army took over a week after President Ahmed Sékou Touré died. Colonel Lansana Conté ruled until he died in 2008.'}
            - {name: 'Lesotho 1986', text: 'General Justin Lekhanya overthrew Prime Minister Leabua Jonathan. The military ruled until 1993.'}
            - {name: 'Burkina Faso 1987', text: 'Blaise Compaoré took power in a coup in which President Thomas Sankara was killed. Compaoré ruled until 2014.'}
            - {name: 'Haiti 1988', text: 'Soldiers overthrew General Henri Namphy. General Prosper Avril ruled until protests drove him out in 1990.'}
            - {name: 'Gambia 1994', text: 'Lieutenant Yahya Jammeh overthrew President Dawda Jawara. Jammeh ruled until 2017.'}
            - {name: 'Ivory Coast 1999', text: 'Soldiers overthrew President Henri Konan Bédié. General Robert Guéï ruled for ten months.'}
            - {name: 'Mauritania 2005', text: 'Colonel Ely Ould Mohamed Vall removed President Maaouya Ould Sid''Ahmed Taya while he was abroad. A military council ruled until elections in 2007.'}
            - {name: 'Guinea 2008', text: 'Captain Moussa Dadis Camara seized power hours after President Lansana Conté died. Camara ruled until he was shot and wounded by an aide in 2009.'}
        - heading: 'Civil war, or no working government'
          cases:
            - {name: 'Iraq 1958', text: 'Army officers led by Abd al-Karim Qasim killed King Faisal II and ended the monarchy. Qasim ruled as dictator until he was killed in 1963. By 1961 there was civil war.'}
            - {name: 'Laos 1960', text: 'Captain Kong Le seized Vientiane from a right-wing government. General Phoumi Nosavan retook the city within months, and civil war went on.'}
            - {name: 'North Yemen 1962', text: 'Officers led by Abdullah al-Sallal overthrew Imam Muhammad al-Badr. A military republic under Sallal, and eight years of civil war.'}
            - {name: 'Iraq 1963', text: 'The Ba''ath Party and allied officers overthrew and shot Abd al-Karim Qasim. Ba''athists ruled for nine months, then Abdul Salam Arif. By 1965 there was civil war.'}
            - {name: 'South Vietnam 1963', text: 'Generals overthrew and killed President Ngo Dinh Diem, with US approval. A run of military governments followed. By 1964 there was civil war.'}
            - {name: 'Indonesia 1966', text: 'General Suharto forced President Sukarno to hand over his powers after mass killings of communists. Suharto ruled until 1998. By 1975 there was war in East Timor.'}
            - {name: 'Iraq 1968', text: 'The Ba''ath Party overthrew President Abdul Rahman Arif. The Ba''ath Party ruled until 2003, from 1979 under Saddam Hussein. By 1969 there was civil war.'}
            - {name: 'Cambodia 1970', text: 'General Lon Nol removed Prince Norodom Sihanouk. Lon Nol ruled through a civil war that the Khmer Rouge won in 1975.'}
            - {name: 'Uganda 1971', text: 'General Idi Amin overthrew President Milton Obote. Amin ruled until 1979, and his regime killed hundreds of thousands. By 1981 there was civil war.'}
            - {name: 'Afghanistan 1973', text: 'Mohammed Daoud Khan overthrew his cousin, King Zahir Shah. Daoud ruled as president until he was killed in 1978. By 1978 there was civil war.'}
            - {name: 'Chad 1975', text: 'Soldiers killed President François Tombalbaye. General Félix Malloum ruled until civil war drove him out in 1979.'}
            - {name: 'Afghanistan 1978', text: 'Communist officers killed President Mohammed Daoud Khan. A communist government took over, and the Soviet Union invaded in 1979. By 1979 there was civil war.'}
            - {name: 'Uganda 1985', text: 'Officers led by Tito Okello overthrew President Milton Obote. Rebel leader Yoweri Museveni took Kampala six months later, and has ruled since. By 1986 there was civil war.'}
            - {name: 'Burundi 1987', text: 'Major Pierre Buyoya overthrew President Jean-Baptiste Bagaza while he was abroad. Buyoya ruled until he lost an election in 1993. By 1997 there was civil war.'}
            - {name: 'Algeria 1992', text: 'The army cancelled an election that Islamists were winning, and made President Chadli Bendjedid resign. The army stayed in charge, and a decade of civil war followed.'}
            - {name: 'Georgia 1992', text: 'Militias and the National Guard drove out President Zviad Gamsakhurdia. A military council invited Eduard Shevardnadze, who ruled until 2003. By 1993 there was civil war.'}
            - {name: 'Sierra Leone 1992', text: 'Young officers led by Valentine Strasser overthrew President Joseph Momoh. Strasser''s junta ruled during the civil war, until 1996.'}
observationMarks:
  force-usually-brings-another-dictatorship: {rows: ['Military coup', 'Civil war or insurgency', 'Foreign force']}
  change-from-within-brings-democracy: {rows: ['Election or reform by insiders']}
  foreign-force-few-cases: {rows: ['Foreign force']}
---
## Observations {#what-replaced-fallen-dictatorships--observations-what-replaced-fallen-dictatorships}

### Dictatorships toppled by force almost never gave way to a lasting democracy {#what-replaced-fallen-dictatorships--force-usually-brings-another-dictatorship}

Of the 104 ended by a coup, a civil war or foreign force, 3 were followed by a lasting democracy: Portugal, Panama and Liberia. [1](#source-what-replaced-fallen-dictatorships-1) [3](#source-what-replaced-fallen-dictatorships-3) In 84 the next government was another dictatorship. [1](#source-what-replaced-fallen-dictatorships-1) In 32 there was a civil war within ten years, or no working government. [4](#source-what-replaced-fallen-dictatorships-4)

### Elections and reforms by insiders brought lasting democracy most often {#what-replaced-fallen-dictatorships--change-from-within-brings-democracy}

Of the 69 that ended this way, 24 were followed by a lasting democracy. [1](#source-what-replaced-fallen-dictatorships-1) [3](#source-what-replaced-fallen-dictatorships-3) Geddes, Wright and Frantz, who don't ask whether a democracy lasted, find the same split: "fewer than one in five coerced regime breakdowns result in democracy, while nearly three-quarters of non-coerced collapses do". They count uprisings as coerced. [2](#source-what-replaced-fallen-dictatorships-2)

## Subtleties {#what-replaced-fallen-dictatorships--subtleties-what-replaced-fallen-dictatorships}

### Foreign force is only ten cases {#what-replaced-fallen-dictatorships--foreign-force-few-cases}

Ten cases are too few for an exact rate. Panama is the only one that passes. Haiti and Sierra Leone had elected leaders restored, but Haiti's democracy didn't last and Sierra Leone's civil war went on. [1](#source-what-replaced-fallen-dictatorships-1) [4](#source-what-replaced-fallen-dictatorships-4)
