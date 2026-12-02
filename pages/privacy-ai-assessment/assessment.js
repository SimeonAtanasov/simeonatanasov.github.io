(function () {
	"use strict";

	/* =================================================================
	 *  Privacy Assessment (DPIA screening) and AI Risk Assessment.
	 *  Modeled on real-world practitioner assessment structures
	 *  (a DPIA screening assessment and an EU AI Act risk
	 *  assessment / AI inventory), fully genericized - no company-
	 *  specific process names, teams, or systems.
	 * ================================================================= */

	var LEVELS = ["Low", "Medium", "High"]; // ascending order for escalate()
	function escalate(current, next) {
		return LEVELS.indexOf(next) > LEVELS.indexOf(current) ? next : current;
	}

	/* ---------------- SHARED VOCABULARIES ----------------
	 * Used by more than one module so answers carry across intact
	 * (the Privacy Assessment hands its lawful bases and DPIA criteria
	 * straight to the full DPIA rather than being re-inferred). */

	var ART6_BASES = [
		"Consent of the individual",
		"Necessary for the performance of a contract with the individual",
		"Necessary for compliance with a legal obligation",
		"Necessary to protect vital interests",
		"Necessary for a task carried out in the public interest or official authority",
		"Necessary for the legitimate interests of the organization or a third party"
	];

	var ART9_CONDITIONS = [
		"Explicit consent of the individual",
		"Obligations and rights in employment, social security and social protection law",
		"Protection of vital interests where the individual cannot consent",
		"Processing relating to members of a not-for-profit body",
		"Data manifestly made public by the individual",
		"Establishment, exercise or defence of legal claims",
		"Substantial public interest, on the basis of law",
		"Preventive or occupational medicine, assessment of working capacity, or health or social care",
		"Public interest in the area of public health",
		"Archiving, scientific or historical research, or statistical purposes"
	];

	// Art. 35(3) as expanded by the European guidance. Two or more
	// normally means a full DPIA is required.
	var DPIA_TRIGGERS = [
		"Evaluation, scoring, profiling or prediction",
		"Automated decision-making with a legal or similarly significant effect",
		"Systematic monitoring, including of a publicly accessible area or of employees",
		"Special category data, criminal offence data, or data of a highly personal nature",
		"Large-scale processing",
		"Matching or combining datasets",
		"Data concerning vulnerable individuals (children, employees, patients, the elderly)",
		"Innovative use, or a new technology or organisational solution",
		"Processing that prevents individuals from exercising a right, using a service, or entering a contract"
	];

	var DPIA_CONTROLS = [
		"Data minimisation (unnecessary fields removed)",
		"Purpose limitation (processing scope restricted)",
		"Access rights management and least privilege",
		"Access logging and monitoring",
		"Encryption in transit and at rest",
		"Pseudonymisation",
		"Anonymisation or aggregation for secondary uses",
		"Data masking in non-production environments",
		"Data processing agreement with the supplier",
		"Data protection clauses in third-party contracts",
		"Intra-group data processing agreement",
		"Appropriate safeguards for transfers outside the home region",
		"Legitimate interest balancing test completed",
		"Processing recorded in the RoPA",
		"Retention and deletion rules implemented in the system",
		"Accuracy and data quality checks",
		"Human review of automated or AI-supported outputs",
		"Restrictions on profiling, monitoring or automated decisions",
		"Privacy notice covering this processing",
		"Consent or preference management",
		"Mechanisms for individuals to exercise their rights",
		"Supplier due diligence",
		"Measures tailored to employees or other vulnerable individuals",
		"Backup and tested restore procedure",
		"Security testing or penetration testing",
		"Training for staff handling this data",
		"Incident response and breach notification procedure",
		"DPIA performed",
		"Prior consultation with the supervisory authority"
	];

	var TRANSFER_SAFEGUARDS = [
		"Adequacy decision",
		"EU-US Data Privacy Framework (certified US recipient)",
		"Standard contractual clauses (controller to processor)",
		"Standard contractual clauses (controller to controller)",
		"Binding corporate rules",
		"Approved code of conduct",
		"Approved certification mechanism",
		"Approved ad hoc contractual clauses",
		"UK international data transfer addendum",
		"Derogation for a specific situation",
		"None identified yet"
	];

	// Vendor characteristics that make a transfer impact assessment
	// necessary, because they raise the risk of foreign authority access.
	var TIA_TRIGGERS = [
		"The supplier is a telecommunications carrier or internet service provider",
		"The supplier provides a communications service (email, messaging, video)",
		"The supplier provides cloud storage available to the general public",
		"The supplier provides remote computing services (virtual machines, AI, financial processing)",
		"The supplier can access communications between our users, or between us and our users",
		"The supplier is wholly or partly state-owned",
		"The supplier processes or stores financial or payment information",
		"The supplier or its subcontractors store data in a country without an adequacy decision"
	];

	// A transfer resting only on an adequacy decision or the EU-US Data
	// Privacy Framework does not need a transfer impact assessment. Any other
	// mechanism, or none recorded yet, does.
	var NO_TIA_MECHANISMS = ["Adequacy decision", "EU-US Data Privacy Framework (certified US recipient)", "EU-US Data Privacy Framework"];
	function tiaNeeded(transfers, mechanisms) {
		if (transfers !== "Yes") return false;
		mechanisms = mechanisms || [];
		if (!mechanisms.length) return true;
		return mechanisms.some(function (m) { return NO_TIA_MECHANISMS.indexOf(m) === -1; });
	}

	function hasEmployeeData(a) {
		return (a.dataSubjects || []).indexOf("Employees and contractors") !== -1 ||
			(a.vulnerableTypes || []).indexOf("Employees and other staff members") !== -1;
	}

	var DATA_SUBJECT_TYPES = [
		"Customers",
		"Consumers",
		"Employees and contractors",
		"Job candidates",
		"Suppliers and business partners",
		"Website or app users",
		"Children",
		"Other"
	];

	// Grouped the way a data inventory usually groups elements.
	var DATA_CATEGORIES = [
		"Basic identity and personal characteristics (name, date of birth, nationality)",
		"Private contact information (home address, personal email, personal phone)",
		"Business contact information (job title, work email, work phone, department)",
		"Official identification (passport, national ID, tax or social security number)",
		"Employment administration data (contract, working time, absence, leavers)",
		"Compensation and benefits (salary, bonuses, pension, deductions)",
		"Education, qualifications and training records",
		"Work activities and performance (objectives, appraisals, disciplinary records)",
		"Bank and card data (account details, payment card data)",
		"Financial and credit data (credit checks, financial history)",
		"Assigned company assets (devices, access badges, company car, fines)",
		"Travel and expense data",
		"Family relations and dependants",
		"Location, movement or telematics data",
		"Logs, recordings and monitoring data (CCTV, call recordings, system logs)",
		"Technical identifiers, authentication and authorisation data",
		"Social media and internet activity",
		"Lifestyle and preferences",
		"Workplace safety and incident data",
		"Background checks (employment, education, criminal record)",
		"Special category data (health, genetic, biometric data used to uniquely identify a person, racial or ethnic origin, religious or philosophical beliefs, political opinion, trade union membership, sex life or orientation)",
		"Criminal offence data",
		"Other"
	];

	var VULNERABLE_TYPES = [
		"Children (under 13)",
		"Employees and other staff members",
		"Patients, or people with a mental or physical illness",
		"Elderly people",
		"People in financial hardship or debt",
		"Asylum seekers or people in a dependent position",
		"Other"
	];

	var PROCESSING_PURPOSES = [
		"Service delivery or contract performance",
		"HR administration and workforce management",
		"Recruitment and candidate assessment",
		"Payroll, benefits and expenses",
		"Customer service and support",
		"Marketing, advertising and audience analytics",
		"Sales, CRM and account management",
		"Product or service improvement and research",
		"Business intelligence and reporting",
		"Legal and regulatory compliance",
		"Security, fraud prevention and investigations",
		"Health, safety and workplace incident management",
		"Supplier and third-party management",
		"Other"
	];

	var MARKETING_TECH = [
		"Cookies",
		"Pixel tags or web beacons",
		"Browser fingerprinting",
		"Analytics tools",
		"Profiling or audience-segmentation tools",
		"Movement sensors",
		"Cameras",
		"Location tracking",
		"Automated decision-making or algorithmic targeting",
		"None of these",
		"Other"
	];

	var ADVERTISING_BIAS = [
		"Race or ethnic origin",
		"Gender",
		"Age",
		"Physical characteristics",
		"Socioeconomic status",
		"Health status",
		"No identified bias",
		"Other"
	];

	// Region shortcuts first (so ticking one covers a whole group without
	// hunting down every member state), then the full country list
	// alphabetically, then "Other" for anything not listed. Shared across
	// modules so the Privacy Assessment's answer carries over to the DPIA
	// intact rather than being retyped.
	var COUNTRIES_REGIONS = [
		"Global / worldwide (all countries)",
		"Whole EU/EEA (all member states)",
		"Whole European Union (EU) only",
		"Whole EFTA (Iceland, Liechtenstein, Norway, Switzerland)",
		"Whole United Kingdom",
		"Whole North America (US & Canada)",
		"Whole Latin America & the Caribbean",
		"Whole Asia-Pacific (APAC)",
		"Whole Middle East",
		"Whole Africa",
		"Afghanistan", "Albania", "Algeria", "Andorra", "Angola", "Antigua and Barbuda", "Argentina", "Armenia", "Australia", "Austria",
		"Azerbaijan", "Bahamas", "Bahrain", "Bangladesh", "Barbados", "Belarus", "Belgium", "Belize", "Benin", "Bhutan",
		"Bolivia", "Bosnia and Herzegovina", "Botswana", "Brazil", "Brunei", "Bulgaria", "Burkina Faso", "Burundi", "Cabo Verde", "Cambodia",
		"Cameroon", "Canada", "Central African Republic", "Chad", "Chile", "China", "Colombia", "Comoros", "Congo (Republic of the)", "Congo (Democratic Republic of the)",
		"Costa Rica", "Croatia", "Cuba", "Cyprus", "Czechia", "Denmark", "Djibouti", "Dominica", "Dominican Republic", "Ecuador",
		"Egypt", "El Salvador", "Equatorial Guinea", "Eritrea", "Estonia", "Eswatini", "Ethiopia", "Fiji", "Finland", "France",
		"Gabon", "Gambia", "Georgia", "Germany", "Ghana", "Greece", "Grenada", "Guatemala", "Guinea", "Guinea-Bissau",
		"Guyana", "Haiti", "Honduras", "Hong Kong SAR", "Hungary", "Iceland", "India", "Indonesia", "Iran", "Iraq",
		"Ireland", "Israel", "Italy", "Jamaica", "Japan", "Jordan", "Kazakhstan", "Kenya", "Kiribati", "Kosovo",
		"Kuwait", "Kyrgyzstan", "Laos", "Latvia", "Lebanon", "Lesotho", "Liberia", "Libya", "Liechtenstein", "Lithuania",
		"Luxembourg", "Macau SAR", "Madagascar", "Malawi", "Malaysia", "Maldives", "Mali", "Malta", "Marshall Islands", "Mauritania",
		"Mauritius", "Mexico", "Micronesia", "Moldova", "Monaco", "Mongolia", "Montenegro", "Morocco", "Mozambique", "Myanmar",
		"Namibia", "Nauru", "Nepal", "Netherlands", "New Zealand", "Nicaragua", "Niger", "Nigeria", "North Korea", "North Macedonia",
		"Norway", "Oman", "Pakistan", "Palau", "Palestine", "Panama", "Papua New Guinea", "Paraguay", "Peru", "Philippines",
		"Poland", "Portugal", "Qatar", "Romania", "Russia", "Rwanda", "Saint Kitts and Nevis", "Saint Lucia", "Saint Vincent and the Grenadines", "Samoa",
		"San Marino", "Sao Tome and Principe", "Saudi Arabia", "Senegal", "Serbia", "Seychelles", "Sierra Leone", "Singapore", "Slovakia", "Slovenia",
		"Solomon Islands", "Somalia", "South Africa", "South Korea", "South Sudan", "Spain", "Sri Lanka", "Sudan", "Suriname", "Sweden",
		"Switzerland", "Syria", "Taiwan", "Tajikistan", "Tanzania", "Thailand", "Timor-Leste", "Togo", "Tonga", "Trinidad and Tobago",
		"Tunisia", "Turkey", "Turkmenistan", "Tuvalu", "Uganda", "Ukraine", "United Arab Emirates", "United Kingdom", "United States", "Uruguay",
		"Uzbekistan", "Vanuatu", "Vatican City", "Venezuela", "Vietnam", "Yemen", "Zambia", "Zimbabwe",
		"Other"
	];

	/* ---------------- PRIVACY ASSESSMENT ---------------- */
	var PRIVACY_STEPS = [
		{
			key: "basics",
			title: "Project information",
			questions: [
				{ id: "name", type: "text", label: "Process or project name" },
				{ id: "description", type: "textarea", label: "Describe the project or planned activity: what it does, for whom, and why it is needed" },
				{ id: "projectTypes", type: "multiselect", label: "What type of project is this?", options: [
					"General project",
					"Marketing project",
					"Business analytics project",
					"Involves an AI system"
				] },
				{ id: "changeType", type: "select", label: "Is this a new activity or a change to an existing one?", options: ["New activity", "Changed activity", "Not sure"] },
				{ id: "goLiveDate", type: "date", label: "When will it become operational? (leave blank if already live or not set)" },
				{ id: "countries", type: "multiselect", label: "Which countries or regions does this process apply to?", options: COUNTRIES_REGIONS,
					note: { label: "Specify the other country or countries", visibleIf: function (v) { return (v || []).indexOf("Other") !== -1; } } },
				{ id: "area", type: "select", label: "Which business area does this belong to?", options: ["HR & People", "Marketing & Sales", "Customer Service", "Finance", "IT & Technology", "Supply Chain & Operations", "Legal & Compliance", "Other"],
					note: { label: "Specify the business area", visibleIf: function (v) { return v === "Other"; } } },
				{ id: "projectOwner", type: "text", label: "Who owns this project? (name or role of the business owner, and any other team contacts)" },
				{ id: "referenceNumbers", type: "text", label: "Reference numbers (ticket, project or demand IDs) so this assessment can be traced back" }
			]
		},
		{
			key: "gate",
			title: "Screening",
			questions: [
				{ id: "hasPersonalData", type: "yesno", label: "Will personal data be processed - any information relating to an identified or identifiable individual?",
					note: { label: function (v) { return v === "Yes" ? "Briefly clarify what personal data is involved" : "Explain why no personal data is involved (e.g. fully anonymous or aggregate data only)"; }, visibleIf: function (v) { return !!v; } } }
			]
		},
		{
			key: "subjects",
			title: "Whose data, and what data",
			visibleIf: function (a) { return a.hasPersonalData === "Yes"; },
			questions: [
				{ id: "dataSubjects", type: "multiselect", label: "Whose personal data will be processed?", options: DATA_SUBJECT_TYPES,
					note: { label: "Specify the other data subjects", visibleIf: function (v) { return (v || []).indexOf("Other") !== -1; } } },
				{ id: "dataCategories", type: "multiselect", label: "What categories of personal data will be processed?", options: DATA_CATEGORIES,
					note: { label: "Specify the other data categories", visibleIf: function (v) { return (v || []).indexOf("Other") !== -1; } } },
				{ id: "vulnerableTypes", type: "multiselect", label: "Are any of the individuals vulnerable? Select all that apply - leave blank if none.", options: VULNERABLE_TYPES,
					note: { label: "Specify the other vulnerable group", visibleIf: function (v) { return (v || []).indexOf("Other") !== -1; } } },
				{ id: "businessCriticalData", type: "select", label: "Apart from personal data, is any business-critical data processed - evidence of business decisions, contracts, activities or transactions that may be needed for audit or legal purposes?", options: ["Yes", "No", "Not sure"],
					note: { label: "What business-critical data, and which retention rules apply to it?", visibleIf: function (v) { return v === "Yes"; } } },
				{ id: "employeeLabourCheck", type: "select", label: "Employee data is involved. Have labour law requirements, and any works council or employee representative involvement, been checked?", options: ["Yes", "No", "Not yet", "Not required in the countries concerned"],
					visibleIf: function (a) { return hasEmployeeData(a); },
					note: { label: function (v) { return v === "Yes" ? "Who was consulted, and what was agreed?" : "Explain the basis for that answer"; }, visibleIf: function (v) { return v === "Yes" || v === "Not required in the countries concerned"; } } },
				{ id: "recordVolume", type: "select", label: "Roughly how many individuals will be involved?", options: [
					"Fewer than 100", "100 to 1,000", "1,000 to 10,000", "10,000 to 100,000", "More than 100,000", "Not yet known"
				] }
			]
		},
		{
			key: "purposes",
			title: "Purposes, lawful basis & retention",
			visibleIf: function (a) { return a.hasPersonalData === "Yes"; },
			intro: "Personal data cannot be kept indefinitely - every purpose needs its own retention period, defined before processing starts.",
			questions: [
				{ id: "purposes", type: "multiselect", label: "What are the purposes of processing?", options: PROCESSING_PURPOSES,
					note: { label: "Specify the other purpose(s)", visibleIf: function (v) { return (v || []).indexOf("Other") !== -1; } } },
				{ id: "purposeRetention", type: "textarea", label: "List each purpose with its retention period. Be specific - \"business analytics\" is not a purpose.",
					placeholder: "Purpose: … / Retention: …" },
				{ id: "retentionDefined", type: "select", label: "Is a retention period defined and documented for every purpose above?", options: ["Yes", "Partially", "No"],
					note: { label: "Specify the retention period(s) and how deletion is enforced", visibleIf: function (v) { return v === "Yes" || v === "Partially"; } } },
				{ id: "legalGrounds", type: "multiselect", label: "What is the lawful basis for processing (Art. 6)?", options: ART6_BASES },
				{ id: "specialCategoryGrounds", type: "multiselect", label: "Which Art. 9 condition applies to the special category data?", options: ART9_CONDITIONS,
					visibleIf: function (a) { return computeSpecialCategory(a); } },
				{ id: "deIdentificationPossible", type: "select", label: "Could the purposes be achieved using de-identified data instead?", options: ["Yes - and we will", "Yes, partially", "No - identifiable data is necessary", "Not yet assessed"],
					note: { label: "Explain why identifiable data is necessary, or what will be de-identified", visibleIf: function (v) { return !!v; } } },
				{ id: "privacyNotice", type: "select", label: "Is this purpose covered by an existing privacy notice?", options: ["Yes", "No", "Not sure"],
					note: { label: function (v) { return v === "Yes" ? "Which notice, and where is it published?" : "What is the plan and timeline to inform individuals?"; }, visibleIf: function (v) { return !!v; } } }
			]
		},
		{
			key: "access",
			title: "Access, systems & outputs",
			visibleIf: function (a) { return a.hasPersonalData === "Yes"; },
			questions: [
				{ id: "internalAccess", type: "textarea", label: "Which departments, functions or roles will have access to the personal data, and why does each need it?" },
				{ id: "systemsAssets", type: "textarea", label: "Which systems, applications or services will hold or process the data?" },
				{ id: "systemOfRecord", type: "select", label: "Will any system here act as the system of record - the authoritative and only storage location for this data?", options: ["Yes", "No", "Not sure"],
					note: { label: "Which system, and are retention and deletion rules defined in it?", visibleIf: function (v) { return v === "Yes"; } } },
				{ id: "appDecommissioning", type: "select", label: "Does this require decommissioning an old application?", options: ["Yes", "No", "Not sure"],
					note: { label: "What happens to the data in the old system - migrated, archived or securely destroyed?", visibleIf: function (v) { return v === "Yes"; } } },
				{ id: "mobileComponent", type: "select", label: "Is there a mobile component (mobile app, wearable, handheld device)?", options: ["Yes", "No", "Not sure"],
					note: { label: "Describe the mobile component", visibleIf: function (v) { return v === "Yes"; } } },
				{ id: "dataExtracts", type: "select", label: "Can personal data be extracted to other systems or formats (spreadsheet, email, PDF)?", options: ["Yes", "No", "Not sure"],
					note: { label: "Who can extract data, and what controls apply to the extracts?", visibleIf: function (v) { return v === "Yes"; } } },
				{ id: "automatedReports", type: "select", label: "Does it allow self-made or automated reports containing personal data?", options: ["Yes", "No", "Not sure"],
					note: { label: "Who can build reports, and who receives them?", visibleIf: function (v) { return v === "Yes"; } } },
				{ id: "reportControls", type: "textarea", label: "What controls govern report creation, distribution, storage and deletion?",
					visibleIf: function (a) { return a.automatedReports === "Yes" || a.dataExtracts === "Yes"; } }
			]
		},
		{
			key: "thirdparties",
			title: "Third parties & transfers",
			visibleIf: function (a) { return a.hasPersonalData === "Yes"; },
			questions: [
				{ id: "thirdPartySharing", type: "yesno", label: "Will any organization outside your own come into contact with the personal data?",
					note: { label: "Who are they, and what will they do with the data?", visibleIf: function (v) { return v === "Yes"; } } },
				{ id: "processorsInvolved", type: "yesno", label: "Are any of them acting on your behalf as a processor?",
					visibleIf: function (a) { return a.thirdPartySharing === "Yes"; },
					note: { label: "Is a data processing agreement in place with each of them?", visibleIf: function (v) { return !!v; } } },
				{ id: "processorCountries", type: "text", label: "In which countries will they process or access the data (including hosting)?",
					visibleIf: function (a) { return a.processorsInvolved === "Yes"; } },
				{ id: "transfersOutside", type: "select", label: "Will personal data be transferred outside your home region (remote access counts as a transfer)?", options: ["No", "Yes", "Not sure", "Not applicable"] },
				{ id: "transferSafeguards", type: "multiselect", label: "Which safeguard will make that transfer lawful?", options: TRANSFER_SAFEGUARDS,
					visibleIf: function (a) { return a.transfersOutside === "Yes"; },
					note: { label: "Which countries is the data transferred to?", visibleIf: function () { return true; } } },
				{ id: "tiaTriggers", type: "multiselect", label: "Do any of these apply to the supplier? Each one points to a transfer impact assessment. Not asked where the transfer rests only on an adequacy decision or the EU-US Data Privacy Framework.", options: TIA_TRIGGERS,
					visibleIf: function (a) { return tiaNeeded(a.transfersOutside, a.transferSafeguards); } }
			]
		},
		{
			key: "marketing",
			title: "Marketing",
			visibleIf: function (a) { return a.hasPersonalData === "Yes" && (a.projectTypes || []).indexOf("Marketing project") !== -1; },
			questions: [
				{ id: "marketingTech", type: "multiselect", label: "Does the activity use any technology for tracking, profiling, aggregating or predicting behaviour?", options: MARKETING_TECH,
					note: { label: "Describe the technology in full - avoid abbreviations", visibleIf: function () { return true; } } },
				{ id: "socialMedia", type: "textarea", label: "Which social media or online networks are involved, and what is each party's data protection role?" },
				{ id: "furtherProcessing", type: "textarea", label: "Is there any intention to use the data later for something outside the original purpose? Describe it." },
				{ id: "consentManagement", type: "textarea", label: "If the processing relies on consent, how is it obtained, layered, recorded and withdrawn?" },
				{ id: "externalPerception", type: "textarea", label: "How could this activity be perceived by people outside the organization if the details became public?" },
				{ id: "consumerExperience", type: "textarea", label: "Describe the consumer or customer experience: profiles created, accounts, forms, and what individuals see." },
				{ id: "advertisingBias", type: "multiselect", label: "Is there potential bias in the behavioural or targeted advertising?", options: ADVERTISING_BIAS,
					note: { label: "Describe the bias and how it will be addressed", visibleIf: function (v) { return (v || []).length && (v || []).indexOf("No identified bias") === -1; } } },
				{ id: "vendorSanctioned", type: "select", label: "Have the chosen suppliers ever been sanctioned or audited by a supervisory authority?", options: ["No", "Yes", "Not sure"],
					note: { label: "Which supplier, and what was the outcome?", visibleIf: function (v) { return v === "Yes"; } } }
			]
		},
		{
			key: "analytics",
			title: "Business analytics",
			visibleIf: function (a) { return a.hasPersonalData === "Yes" && (a.projectTypes || []).indexOf("Business analytics project") !== -1; },
			questions: [
				{ id: "dataSources", type: "textarea", label: "Describe every source of data used, including the systems the data is pulled from and how any combined dataset was assembled." },
				{ id: "thirdPartySourced", type: "yesno", label: "Is any data sourced through a relationship with third parties (wholesalers, data providers, B2B platforms, agencies)?",
					note: { label: "Which parties, and on what contractual basis?", visibleIf: function (v) { return v === "Yes"; } } },
				{ id: "publicPlatformSourced", type: "yesno", label: "Is any data sourced from independent platforms or publicly accessible sources?",
					note: { label: "Which sources, and does their licensing permit this use?", visibleIf: function (v) { return v === "Yes"; } } },
				{ id: "competitorData", type: "yesno", label: "Does the data include competitor product data (in any form, including image recognition)?",
					note: { label: "Describe the data and which roles can access it", visibleIf: function (v) { return v === "Yes"; } } },
				{ id: "competitorDataAccess", type: "textarea", label: "Which departments or roles will have access to the competitor product data, and to the analytics output?",
					visibleIf: function (a) { return a.competitorData === "Yes"; } },
				{ id: "intermediateControls", type: "textarea", label: "What controls apply to intermediate extracts and exchanges before the final analytics output?" },
				{ id: "sharingWithAffiliates", type: "yesno", label: "Will the data be shared with a parent company or affiliates?",
					note: { label: "Which entities, and under what agreement?", visibleIf: function (v) { return v === "Yes"; } } },
				{ id: "sharingWithCompetitors", type: "yesno", label: "Will the data be shared with competitors (e.g. an open-innovation or industry initiative)?",
					note: { label: "Describe the arrangement and any competition-law review", visibleIf: function (v) { return v === "Yes"; } } }
			]
		},
		{
			key: "ethics",
			title: "Ethics & fairness",
			visibleIf: function (a) { return a.hasPersonalData === "Yes"; },
			intro: "Beyond strict legal compliance: whether the processing is fair, proportionate and defensible to the people whose data it is.",
			questions: [
				{ id: "benefitToIndividuals", type: "select", label: "Does the use of the data benefit the individuals as much as it benefits the organization?", options: ["Yes", "No", "Not applicable"],
					note: { label: function (v) { return v === "Yes" ? "How do they benefit?" : "Why is the processing necessary despite that?"; }, visibleIf: function (v) { return !!v; } } },
				{ id: "continuousMinimisation", type: "select", label: "Is there an active effort to minimise the data used over time?", options: ["Yes", "No", "Not applicable"],
					note: { label: "Explain", visibleIf: function (v) { return !!v; } } },
				{ id: "insightsSustainable", type: "select", label: "Are the insights meaningful over the long term, or a one-off observation?", options: ["Meaningful long term", "One-off observation", "Not sure"] },
				{ id: "transparentInclusive", type: "select", label: "Is the use of data transparent and inclusive?", options: ["Yes", "No", "Not applicable"],
					note: { label: "Explain how", visibleIf: function (v) { return !!v; } } },
				{ id: "minorityGroups", type: "textarea", label: "How do you make sure the processing does not negatively affect minority or under-represented groups?" },
				{ id: "individualReaction", type: "textarea", label: "How would individuals react if they knew every detail of this processing? What complaints can you anticipate?" }
			]
		},
		{
			key: "dpia-screening",
			title: "DPIA screening",
			visibleIf: function (a) { return a.hasPersonalData === "Yes"; },
			intro: "These are the Art. 35(3) criteria. Two or more normally means a full DPIA is required.",
			questions: [
				{ id: "dpiaTriggers", type: "multiselect", label: "Which of these apply to the processing?", options: DPIA_TRIGGERS,
					note: { label: "Any national blacklist or whitelist entry, or sector-specific requirement, that applies", visibleIf: function () { return true; } } },
				{ id: "inventoried", type: "yesno", label: "Is this processing already recorded in your data inventory / RoPA?",
					note: { label: "When will it be added?", visibleIf: function (v) { return v === "No"; } } }
			]
		},
		{
			key: "controls",
			title: "Controls already in place",
			visibleIf: function (a) { return a.hasPersonalData === "Yes"; },
			questions: [
				{ id: "controlsInPlace", type: "multiselect", label: "Which data protection controls are already in place for this processing?", options: DPIA_CONTROLS,
					note: { label: "Any other control worth recording", visibleIf: function () { return true; } } }
			]
		}
	];

	function computeSpecialCategory(a) {
		return (a.dataCategories || []).some(function (c) {
			return c.indexOf("Special category data") === 0 || c.indexOf("Criminal offence data") === 0;
		});
	}

	function hasVulnerable(a) {
		return (a.vulnerableTypes || []).length > 0;
	}

	function privacyResult(a) {
		if (a.hasPersonalData !== "Yes") {
			return { na: true, level: "Not Applicable", dpia: "Not required", triggers: [], factors: [
				{ title: "No personal data identified", detail: "Based on your answer, this process does not appear to involve personal data. Keep this screening as the record of that decision, and re-screen if the scope changes.", severity: "low" }
			] };
		}

		var factors = [];
		var level = "Low";
		var specialCat = computeSpecialCategory(a);
		var triggers = (a.dpiaTriggers || []);

		if (specialCat) {
			factors.push({ title: "Special category or criminal offence data", detail: "This needs a condition under Art. 9 (or Art. 10) in addition to the Art. 6 lawful basis, and attracts extra safeguards.", severity: "high" });
			level = escalate(level, "Medium");
		}
		if (specialCat && !(a.specialCategoryGrounds || []).length) {
			factors.push({ title: "No Art. 9 condition selected", detail: "Special category data cannot be processed on an Art. 6 basis alone. Identify the Art. 9 condition explicitly before processing starts.", severity: "high" });
			level = escalate(level, "High");
		}
		if (!(a.legalGrounds || []).length) {
			factors.push({ title: "No lawful basis recorded", detail: "Every processing activity needs a lawful basis identified before processing begins, and stated in the privacy notice.", severity: "high" });
			level = escalate(level, "Medium");
		}
		if ((a.legalGrounds || []).indexOf(ART6_BASES[5]) !== -1 && (a.controlsInPlace || []).indexOf("Legitimate interest balancing test completed") === -1) {
			factors.push({ title: "Legitimate interests without a balancing test", detail: "Where legitimate interests is the basis, document a three-part balancing test - purpose, necessity, and the balance against individuals' rights - and keep it with this assessment.", severity: "medium" });
			level = escalate(level, "Medium");
		}

		if (triggers.indexOf(DPIA_TRIGGERS[1]) !== -1) {
			factors.push({ title: "Automated decision-making with significant effect", detail: "This is a mandatory DPIA trigger under Art. 35(3)(a), and brings individual rights under Art. 22 including the right to human intervention.", severity: "high" });
			level = escalate(level, "High");
		}
		if (triggers.indexOf(DPIA_TRIGGERS[2]) !== -1 || triggers.indexOf(DPIA_TRIGGERS[4]) !== -1) {
			factors.push({ title: "Large-scale or systematic monitoring", detail: "Large-scale processing and systematic monitoring are mandatory DPIA triggers under Art. 35(3)(b) and (c).", severity: "high" });
			level = escalate(level, "High");
		}
		if (hasVulnerable(a)) {
			if (specialCat) {
				factors.push({ title: "Vulnerable individuals and special category data", detail: "Vulnerable individuals - including employees, who cannot freely refuse - combined with special category data substantially raises the risk.", severity: "high" });
				level = escalate(level, "High");
			} else {
				factors.push({ title: "Vulnerable individuals involved", detail: "Where there is an imbalance of power between the individual and the organization, consent is rarely a valid basis and extra care is expected.", severity: "medium" });
				level = escalate(level, "Medium");
			}
		}
		if (a.recordVolume === "More than 100,000" || a.recordVolume === "10,000 to 100,000") {
			factors.push({ title: "Large number of individuals affected", detail: "Volume raises both the regulatory profile of the processing and the practical impact of anything going wrong.", severity: "medium" });
			level = escalate(level, "Medium");
		}

		if (a.retentionDefined !== "Yes") {
			factors.push({ title: "Retention periods not fully defined", detail: "Set a specific period per purpose and make sure deletion is enforced in the system, not just stated in policy.", severity: "medium" });
			level = escalate(level, "Medium");
		}
		if (a.deIdentificationPossible === "Yes - and we will" || a.deIdentificationPossible === "Yes, partially") {
			factors.push({ title: "De-identification is possible", detail: "You have said the purposes could be met with de-identified data. Data minimisation under Art. 5(1)(c) means doing so wherever it is workable - record the decision either way.", severity: "medium" });
		} else if (a.deIdentificationPossible === "Not yet assessed") {
			factors.push({ title: "De-identification not yet assessed", detail: "Assess whether pseudonymised or aggregated data would meet the purpose. It is one of the strongest risk reducers available and regulators expect it to have been considered.", severity: "medium" });
		}
		if (a.privacyNotice === "No") {
			factors.push({ title: "No privacy notice covers this purpose", detail: "Individuals must be told what is processed, why, and their rights, at or before collection. This is usually the quickest gap to close and the most visible if left open.", severity: "high" });
			level = escalate(level, "Medium");
		} else if (a.privacyNotice === "Not sure") {
			factors.push({ title: "Privacy notice coverage unconfirmed", detail: "Check the existing notice actually covers this purpose and these data categories - an existing notice does not automatically extend to a new use.", severity: "medium" });
			level = escalate(level, "Medium");
		}

		if (a.dataExtracts === "Yes" || a.automatedReports === "Yes") {
			if (!a.reportControls) {
				factors.push({ title: "Extracts or reports without documented controls", detail: "Data that leaves the system into spreadsheets, email or reports is where retention rules and access controls usually break down. Record how creation, distribution, storage and deletion are governed.", severity: "medium" });
				level = escalate(level, "Medium");
			}
		}
		if (a.mobileComponent === "Yes") {
			factors.push({ title: "Mobile component involved", detail: "Mobile and wearable components add device-level risks - local storage, background collection, permissions, and loss or theft of the device.", severity: "medium" });
		}
		if (a.systemOfRecord === "Yes") {
			factors.push({ title: "System of record", detail: "If this is the authoritative and only home for the data, retention and deletion rules have to be enforced in this system specifically - there is no upstream copy to fall back on, and nothing else will delete it for you.", severity: "medium" });
			level = escalate(level, "Medium");
		}
		if (a.appDecommissioning === "Yes") {
			factors.push({ title: "Old application being decommissioned", detail: "Decommissioning is where personal data quietly survives - in exports taken \"just in case\", backups, and archived instances. Decide per data set whether it is migrated, archived under a retention rule, or securely destroyed, and record the disposal.", severity: "medium" });
			level = escalate(level, "Medium");
		}
		if (hasEmployeeData(a) && a.employeeLabourCheck !== "Yes" && a.employeeLabourCheck !== "Not required in the countries concerned") {
			factors.push({ title: "Employee data without a labour law check", detail: "In several countries, monitoring or analysing employee data needs works council agreement or employee representative consultation under labour law, separately from anything the GDPR requires. A missing agreement can stop the processing whatever this assessment says, so check it before go-live.", severity: "medium" });
			level = escalate(level, "Medium");
		}
		if (a.businessCriticalData === "Yes") {
			factors.push({ title: "Business-critical data alongside personal data", detail: "Records kept as evidence of decisions, contracts or transactions usually carry their own statutory retention periods, which can be longer than the privacy minimum. Reconcile the two so one rule does not silently override the other.", severity: "medium" });
		}

		if (a.thirdPartySharing === "Yes") {
			factors.push({ title: "Third parties involved", detail: "Confirm each party's role (controller, joint controller or processor) and that an Art. 28 data processing agreement is in place for every processor.", severity: "medium" });
			level = escalate(level, "Medium");
		}
		if (a.transfersOutside === "Yes") {
			var safeguards = a.transferSafeguards || [];
			if (!safeguards.length || safeguards.indexOf("None identified yet") !== -1) {
				factors.push({ title: "International transfer with no safeguard identified", detail: "A transfer outside the home region needs a valid mechanism in place before it starts - adequacy, standard contractual clauses, binding corporate rules or a derogation.", severity: "high" });
				level = escalate(level, "High");
			} else {
				factors.push({ title: "International transfer", detail: "Keep the transfer mechanism and its supporting documentation with this assessment, and re-check it if the destination or supplier changes.", severity: "medium" });
				level = escalate(level, "Medium");
			}
			if (safeguards.some(function (g) { return g.indexOf("EU-US Data Privacy Framework") === 0; })) {
				factors.push({ title: "Transfer relies on the EU-US Data Privacy Framework", detail: "Confirm the recipient's certification is active and covers this data. HR data needs HR coverage specifically. Keep a fallback mechanism in view: two earlier EU-US frameworks were invalidated by the Court of Justice.", severity: "medium" });
			}
			if (tiaNeeded(a.transfersOutside, safeguards) && (a.tiaTriggers || []).length) {
				factors.push({ title: "Transfer impact assessment needed", detail: (a.tiaTriggers || []).length + " supplier characteristic(s) you selected raise the risk of foreign authority access. Complete a transfer impact assessment and identify supplementary measures.", severity: "high" });
				level = escalate(level, "High");
			}
		} else if (a.transfersOutside === "Not sure") {
			factors.push({ title: "Transfer status unclear", detail: "Remote access from outside the region counts as a transfer, including support and administration access. Confirm this before go-live.", severity: "medium" });
			level = escalate(level, "Medium");
		}

		if ((a.marketingTech || []).length && (a.marketingTech || []).indexOf("None of these") === -1) {
			factors.push({ title: "Tracking or profiling technology in use", detail: "Cookies and similar technologies generally need consent under the ePrivacy rules, separately from the GDPR lawful basis for what you then do with the data.", severity: "medium" });
			level = escalate(level, "Medium");
		}
		var bias = (a.advertisingBias || []).filter(function (b) { return b !== "No identified bias"; });
		if (bias.length) {
			factors.push({ title: "Potential bias in targeting", detail: "Targeting that correlates with " + bias.join(", ").toLowerCase() + " risks discriminatory outcomes. Document the mitigation, and be careful where the attribute is a special category.", severity: "high" });
			level = escalate(level, "High");
		}
		if (a.furtherProcessing) {
			factors.push({ title: "Further use of the data is planned", detail: "A new purpose needs its own compatibility assessment, lawful basis and notice. Build the controls in now rather than retrofitting them.", severity: "medium" });
		}
		if (a.sharingWithCompetitors === "Yes") {
			factors.push({ title: "Data sharing with competitors", detail: "Beyond data protection, this needs competition-law review before it goes ahead.", severity: "high" });
			level = escalate(level, "High");
		}
		if (a.publicPlatformSourced === "Yes" || a.thirdPartySourced === "Yes") {
			factors.push({ title: "Data sourced from third parties or public sources", detail: "Where data is not collected from the individual, Art. 14 requires you to inform them - normally within a month - and to confirm the source permitted the reuse.", severity: "medium" });
			level = escalate(level, "Medium");
		}

		if (a.benefitToIndividuals === "No") {
			factors.push({ title: "Little benefit to the individuals", detail: "Processing that benefits only the organization is harder to justify under a fairness and legitimate-interests analysis, and is the kind of thing complaints are made about.", severity: "medium" });
		}
		if (a.inventoried === "No") {
			factors.push({ title: "Not yet in the data inventory / RoPA", detail: "Add this processing activity to your Record of Processing Activities so it is tracked and auditable.", severity: "medium" });
		}

		// DPIA determination follows the trigger count, but sensitive data
		// or an unmitigated high risk level pulls it up as well.
		var dpia;
		if (triggers.length >= 2) dpia = "Required";
		else if (triggers.length === 1) dpia = level === "High" ? "Required" : "Recommended";
		else dpia = level === "High" ? "Recommended" : (level === "Medium" ? "Recommended" : "Not required");

		if (triggers.length >= 2) {
			factors.unshift({ title: "A full DPIA is required", detail: "The processing meets " + triggers.length + " of the Art. 35(3) criteria. Two or more normally makes a DPIA mandatory before processing starts.", severity: "high" });
		} else if (dpia === "Recommended") {
			factors.unshift({ title: "A full DPIA is recommended", detail: "The criteria alone do not make it mandatory, but the risk profile here warrants one. Record your reasoning either way - the decision not to do a DPIA has to be defensible too.", severity: "medium" });
		}

		return { na: false, level: level, dpia: dpia, triggers: triggers, factors: factors };
	}

	/* ---------------- AI RISK ASSESSMENT ---------------- */
	var GENAI_TYPES = ["Generative AI (content generation)", "AI Agent (single, tool-using)", "Agentic AI (multi-agent, autonomous orchestration)"];

	var AI_STEPS = [
		{
			key: "inventory",
			title: "System inventory",
			questions: [
				{ id: "name", type: "text", label: "AI system / use case name" },
				{ id: "description", type: "textarea", label: "Brief description of what it does: its intended purpose, who is affected by its outputs, and where and by whom it is deployed" },
				{ id: "aiType", type: "select", label: "What type of AI capability is this? (A rules-based system is still an AI system under the Act if it infers from its input how to generate outputs.)", options: ["Traditional ML / predictive model"].concat(GENAI_TYPES).concat(["Decision-support / rules-based AI"]) },
				{ id: "lifecycle", type: "select", label: "Lifecycle stage", options: ["Idea / concept", "Pilot", "Production", "Retired"],
					note: { label: "Date placed on the market or put into service (or planned), any significant change since, and whether real-world testing is involved: these set which AI Act dates and transition rules apply", visibleIf: function (v) { return v === "Pilot" || v === "Production"; } } },
				{ id: "ownersAssigned", type: "yesno", label: "Are a business owner and a technical owner formally assigned?",
					note: { label: "Who should be assigned, and by when?", visibleIf: function (v) { return v === "No"; } } }
			]
		},
		{
			key: "regulatory",
			title: "Regulatory screening",
			questions: [
				{ id: "prohibitedUse", type: "select", label: "Does the system fall into a prohibited-use category under the EU AI Act (e.g. social scoring, manipulative/subliminal techniques causing harm, exploiting vulnerabilities, untargeted facial-recognition scraping, workplace/education emotion inference, biometric categorization inferring protected attributes, or, from 2 December 2026, generating non-consensual intimate imagery or child sexual abuse material)?", options: ["No", "Yes", "Unsure"],
					note: { label: "Briefly explain why / what triggered this concern", visibleIf: function (v) { return v === "Yes" || v === "Unsure"; } } },
				{ id: "highRiskAnnexIII", type: "select", label: "Does it fall under an EU AI Act Annex III high-risk category (e.g. employment/HR decisions, access to essential services, credit scoring, biometric identification, law enforcement, migration/border control, education/exam scoring, critical infrastructure safety)? Answer Yes even if you expect the Article 6(3) carve-out to apply; a system that profiles natural persons is always high-risk.", options: ["No", "Yes", "Unsure"],
					note: { label: "Which Annex III category applies (or is suspected), and if you rely on the Article 6(3) carve-out, which of its four situations?", visibleIf: function (v) { return v === "Yes" || v === "Unsure"; } } },
				{ id: "highRiskAnnexI", type: "select", label: "Is it a product, or a safety component of a product, covered by EU product-safety law listed in Annex I (machinery, toys, medical devices, vehicles, aviation, marine equipment, rail, lifts, radio equipment, pressure equipment, PPE, gas appliances, cableways) that has to go through a third-party conformity assessment under that law?", options: ["No", "Yes", "Unsure"],
					note: { label: "Which product legislation, and does it require third-party conformity assessment?", visibleIf: function (v) { return v === "Yes" || v === "Unsure"; } } },
				{ id: "humanOversight", type: "yesno", label: "Does a documented human-oversight and override capability exist for this system's decisions?",
					note: { label: "What oversight mechanism is planned?", visibleIf: function (v) { return v === "No"; } } }
			]
		},
		{
			key: "autonomy",
			title: "Autonomy & agentic risk",
			questions: [
				{ id: "autonomyLevel", type: "select", label: "What actions can the system take without human approval?", options: ["None - a human approves every action", "Low-impact actions only", "Broad autonomous action"],
					note: { label: "Briefly describe what it can do without approval", visibleIf: function (v) { return v === "Broad autonomous action"; } } },
				{ id: "loggingInPlace", type: "yesno", label: "Are all autonomous actions and data access logged, auditable, and attributable to a responsible owner?",
					note: { label: "What's missing, and what's the plan to close the gap?", visibleIf: function (v) { return v === "No"; } } },
				{ id: "multiAgent", type: "yesno", label: "Does the system coordinate with other AI agents, models, or external services (multi-agent orchestration)?" },
				{ id: "multiAgentDocumented", type: "yesno", label: "Are all connected agents/systems identified and documented?", visibleIf: function (a) { return a.multiAgent === "Yes"; },
					note: { label: function (v) { return v === "Yes" ? "List the connected agents/systems and their roles" : "What's missing / what's the plan to document them?"; }, visibleIf: function (v) { return !!v; } } },
				{ id: "broadDataAccess", type: "yesno", label: "Does it have access to sensitive or business-critical systems/data beyond what's strictly needed for its task?",
					note: { label: "Which systems/data, and why is that scope needed?", visibleIf: function (v) { return v === "Yes"; } } }
			]
		},
		{
			key: "data",
			title: "Data sourcing & third-party risk",
			questions: [
				{ id: "thirdPartyData", type: "yesno", label: "Is training or input data sourced from third parties or public/external platforms?",
					note: { label: "Which third parties/platforms, under what licence or lawful access, and with what provenance record? Personal data in that material needs its own GDPR basis.", visibleIf: function (v) { return v === "Yes"; } } },
				{ id: "providerTraining", type: "select", label: "Does the AI provider use your organization's data to train its underlying model?", options: ["No", "Yes", "Unsure"],
					note: { label: "Note any contractual restriction or opt-out status", visibleIf: function (v) { return v === "Yes" || v === "Unsure"; } } },
				{ id: "businessCriticalData", type: "yesno", label: "Does the system process business-critical data (contracts, transactions, financial, legal, or audit records)?",
					note: { label: "Which records?", visibleIf: function (v) { return v === "Yes"; } } },
				{ id: "competitorExposure", type: "yesno", label: "Could its output or data be exposed to competitors or unauthorized external parties?",
					note: { label: "Describe how exposure could occur and any controls in place", visibleIf: function (v) { return v === "Yes"; } } }
			]
		},
		{
			key: "genai",
			title: "Generative AI & context risk",
			visibleIf: function (a) { return GENAI_TYPES.indexOf(a.aiType) !== -1; },
			questions: [
				{ id: "contextSafeguards", type: "select", label: "Are safeguards in place to prevent context poisoning, data leakage, or use of outdated information in the system's memory/context?", options: ["Yes", "Partially", "No"],
					note: { label: "Describe the gap and mitigation plan", visibleIf: function (v) { return v === "Partially" || v === "No"; } } },
				{ id: "outputGuardrails", type: "yesno", label: "Are guardrails in place to prevent unsafe, non-compliant, or unintended outputs, and have they been tested? (Where the system talks to people or generates synthetic content, the Article 50 transparency duties apply on top.)",
					note: { label: "What guardrails are planned?", visibleIf: function (v) { return v === "No"; } } }
			]
		},
		{
			key: "governance",
			title: "Governance",
			questions: [
				{ id: "legalReview", type: "yesno", label: "Has this use case been reviewed by legal/compliance for regulatory risk?",
					note: { label: "When is legal/compliance review planned?", visibleIf: function (v) { return v === "No"; } } },
				{ id: "auditFrequency", type: "yesno", label: "Is a recurring audit or monitoring frequency defined for this system?",
					note: { label: function (v) { return v === "Yes" ? "What's the defined frequency (e.g. quarterly, annual)?" : "What frequency should be defined?"; }, visibleIf: function (v) { return !!v; } } }
			]
		}
	];

	function aiResult(a) {
		var factors = [];
		var regLevel, bizLevel = "Low";

		if (a.prohibitedUse === "Yes") {
			regLevel = "Prohibited";
			factors.push({ title: "Prohibited use", detail: "This use case appears to fall under an EU AI Act prohibited-use category. Stop deployment and escalate to legal immediately.", severity: "high" });
		} else {
			var unresolved = false;
			if (a.prohibitedUse === "Unsure") {
				unresolved = true;
				factors.push({ title: "Prohibited-use status unclear", detail: "Confirm with legal/compliance whether this use case falls under a prohibited category before proceeding. Until that is settled the classification is unresolved, whatever the answers below say.", severity: "high" });
			}
			if (a.highRiskAnnexIII === "Yes") {
				regLevel = "High";
				factors.push({ title: "Likely high-risk (Annex III)", detail: "High-risk systems carry conformity assessment, documentation, logging, human oversight and monitoring obligations under the EU AI Act. For Annex III systems these apply from 2 December 2027 (Regulation (EU) 2026/1744), and registration in the EU database is due before putting into service once the database opens. If you rely on the Article 6(3) carve-out, document the assessment before placing the system on the market and register it under Article 49(2); a system that profiles natural persons cannot use the carve-out.", severity: "high" });
			}
			if (a.highRiskAnnexI === "Yes") {
				regLevel = "High";
				factors.push({ title: "Likely high-risk (Annex I product route)", detail: "A safety component of, or an AI system that is, a product under Annex I legislation requiring third-party conformity assessment is high-risk under Article 6(1). The AI requirements are checked inside the product's own conformity assessment (Section A) or the sectoral law carries the substance (Section B); they apply from 2 August 2028, and the system is not registered in the EU AI database.", severity: "high" });
			}
			if (a.highRiskAnnexIII === "Unsure") {
				unresolved = true;
				factors.push({ title: "Annex III classification unclear", detail: "Confirm Annex III applicability with legal/compliance, including the Article 6(3) carve-out and the profiling override - this drives which obligations apply.", severity: "medium" });
			}
			if (a.highRiskAnnexI === "Unsure") {
				unresolved = true;
				factors.push({ title: "Product-route classification unclear", detail: "Confirm whether the product is covered by Annex I legislation and whether that legislation requires third-party conformity assessment (Article 6(1)).", severity: "medium" });
			}
			if (regLevel !== "High" || a.prohibitedUse === "Unsure") {
				regLevel = unresolved ? "Unresolved" : "Minimal";
			}
			if (regLevel === "Unresolved") {
				factors.push({ title: "Classification unresolved: legal review required", detail: "An Unsure answer on a legal gate leaves the regulatory level open. It is not Limited and not Minimal; do not approve the use case on this result.", severity: "high" });
			}
			if (regLevel === "Minimal") {
				factors.push({ title: "Minimal covers the prohibited and high-risk screens only", detail: "Article 50 transparency duties (telling people they interact with AI, marking synthetic content, emotion recognition and deep fake disclosures) and the general-purpose AI model duties apply separately and are not screened here.", severity: "low" });
			}
		}

		if (a.humanOversight === "No" && regLevel === "High") {
			factors.push({ title: "No documented human oversight", detail: "High-risk systems require meaningful human oversight and an override capability.", severity: "high" });
		}

		if (a.autonomyLevel === "Broad autonomous action" && a.loggingInPlace !== "Yes") {
			factors.push({ title: "Broad autonomy without logging", detail: "Systems with broad autonomous action need full logging and auditability of every action and data access.", severity: "high" });
			bizLevel = escalate(bizLevel, "High");
		} else if (a.autonomyLevel === "Broad autonomous action") {
			bizLevel = escalate(bizLevel, "Medium");
		}

		if (a.multiAgent === "Yes" && a.multiAgentDocumented !== "Yes") {
			factors.push({ title: "Undocumented multi-agent chain", detail: "Identify and document every connected agent, model, and external service this system coordinates with.", severity: "medium" });
			bizLevel = escalate(bizLevel, "Medium");
		}

		if (a.broadDataAccess === "Yes") {
			factors.push({ title: "Broad access to sensitive systems/data", detail: "Apply least-privilege access - scope data and system access to only what the task requires.", severity: "medium" });
			bizLevel = escalate(bizLevel, "Medium");
		}

		if (a.businessCriticalData === "Yes" && (a.loggingInPlace !== "Yes" || a.humanOversight !== "Yes")) {
			factors.push({ title: "Business-critical data without full oversight", detail: "Processing contracts, financial, legal, or audit records calls for both logging and human oversight.", severity: "high" });
			bizLevel = escalate(bizLevel, "High");
		}

		if (a.competitorExposure === "Yes") {
			factors.push({ title: "Possible competitor/external exposure", detail: "Review data segregation and access controls to prevent leakage of sensitive output or data.", severity: "high" });
			bizLevel = escalate(bizLevel, "High");
		}

		if (a.providerTraining === "Yes") {
			factors.push({ title: "Provider trains on your data", detail: "Confirm contractual terms restrict use of your data for the provider's model training, or opt out where possible.", severity: "medium" });
			bizLevel = escalate(bizLevel, "Medium");
		} else if (a.providerTraining === "Unsure") {
			factors.push({ title: "Unclear if provider trains on your data", detail: "Confirm this in the vendor's data processing terms.", severity: "medium" });
		}

		if (a.contextSafeguards === "No") {
			factors.push({ title: "No context/memory safeguards", detail: "Add safeguards against context poisoning, leakage, or reliance on outdated information.", severity: "medium" });
			bizLevel = escalate(bizLevel, "Medium");
		} else if (a.contextSafeguards === "Partially") {
			bizLevel = escalate(bizLevel, "Medium");
		}

		if (a.outputGuardrails === "No") {
			factors.push({ title: "No output guardrails", detail: "Add guardrails to catch unsafe, non-compliant, or unintended outputs before they reach users or downstream systems.", severity: "medium" });
			bizLevel = escalate(bizLevel, "Medium");
		}

		if (a.legalReview !== "Yes") {
			factors.push({ title: "No legal/compliance review on record", detail: "Route this use case through legal/compliance review, especially given its risk profile.", severity: "low" });
		}
		if (a.auditFrequency !== "Yes") {
			factors.push({ title: "No recurring audit cadence defined", detail: "Define a monitoring/audit frequency so risk and performance are reassessed over time, not just at launch.", severity: "low" });
		}

		return { regLevel: regLevel, bizLevel: bizLevel, factors: factors };
	}

	/* =================================================================
	 *  INCIDENT & BREACH SEVERITY ASSESSMENT
	 *
	 *  Intake questionnaire follows the structure of a standard privacy
	 *  incident record (description, reporting, timing, scope, cause,
	 *  communications, mitigation, notification decision).
	 *
	 *  Scoring uses the published ENISA methodology for assessing the
	 *  severity of personal data breaches:
	 *        SE = (DPC x EI) + CB
	 *  where DPC = data processing context, EI = ease of identification
	 *  (a correcting factor, 0.25-1), CB = circumstances of the breach.
	 *  Band thresholds and notification guidance follow the same source.
	 * ================================================================= */

	// Each option: [label, score]. A null score means "not involved".
	var DPC_SIMPLE = [
		["Not involved", null],
		["Simple data is involved and there are no aggravating factors", 1],
		["The data can be used for profiling (e.g. social or financial status)", 2],
		["The data can support assumptions about special-category information", 3],
		["The data is critical to the physical or psychological safety of a vulnerable group", 4]
	];
	var DPC_BEHAVIOURAL = [
		["Not involved", null],
		["The data gives little insight, or could be collected just as easily from public sources", 1],
		["Behavioural data is involved and there are no aggravating factors", 2],
		["The volume and type allow a profile exposing the individual's life or habits", 3],
		["A profile can be built from sensitive data affected by the breach", 4]
	];
	var DPC_FINANCIAL = [
		["Not involved", null],
		["The data gives no real insight into financial status (e.g. only that someone is a customer)", 1],
		["Some financial information, but no significant insight into financial status (e.g. an account number alone)", 2],
		["Financial data is involved and there are no aggravating factors", 3],
		["Full financial information that could enable fraud or financial/social profiling", 4]
	];
	var DPC_SENSITIVE = [
		["Not involved", null],
		["The data gives little insight, or could be collected just as easily from public sources", 1],
		["The nature of the data supports only general assumptions", 2],
		["The nature of the data supports assumptions about sensitive information", 3],
		["Sensitive data is involved and there are no lessening factors", 4]
	];

	var EI_NAME = [
		["Not involved", null],
		["Many people in the country share the same full name", 0.25],
		["Few or no people in the country share the same full name", 0.5],
		["Few or no people in a small city share the same full name", 0.75],
		["Many share the name, but date of birth or email/postal address was also exposed", 1]
	];
	var EI_ID = [
		["Not involved", null],
		["No other information is available, and more cannot be found without access to the reference database", 0.25],
		["The identifier reveals further identifying detail and is linked to other data (address, email)", 0.75],
		["Information from the reference database is also available (ID card, full name, picture)", 1]
	];
	var EI_CONTACT = [
		["Not involved", null],
		["The number or address is not listed in any publicly available register", 0.25],
		["Not listed publicly, but the population concerned is a small city", 0.5],
		["The number or address is listed in a publicly available register", 1]
	];
	var EI_EMAIL = [
		["Not involved", null],
		["Reveals no identifying detail and is not the individual's primary address online", 0.25],
		["Reveals no identifying detail but is the individual's primary address online", 0.75],
		["Reveals the individual's name and is their primary address online", 1]
	];
	var EI_PICTURE = [
		["Not involved", null],
		["Unclear or vague (e.g. distant CCTV footage)", 0.25],
		["Unclear, but the surroundings hint at further identifying detail (e.g. a specific location)", 0.5],
		["Clear, with no other identifying information attached", 0.75],
		["Clear and linked to further information (home address, membership)", 1]
	];
	var EI_CODE = [
		["Not involved", null],
		["Cannot be linked to other personal data without access to the reference database", 0.25],
		["Reveals some detail (e.g. a first name) and is linked to other personal data", 0.75],
		["Reveals the individual's full name, or reference-database data is also available", 1]
	];

	var CB_CONFIDENTIALITY = [
		["No loss of confidentiality", 0],
		["Data was encrypted or pseudonymised, and the key was not affected and remains secure", 0],
		["No evidence that anyone accessed the data", 0],
		["The recipients are known and are cooperating", 0.25],
		["The recipients are unknown, uncooperative, numerous or potentially unlimited", 0.5]
	];
	var CB_INTEGRITY = [
		["No loss of integrity", 0],
		["Data was altered, but there is no sign of incorrect or unlawful use and the originals remain available", 0],
		["Data was altered and possibly misused, but the correct data can be recovered", 0.25],
		["Data was replaced with untrue or unrelated data and cannot be recovered by the organization", 0.5]
	];
	var CB_AVAILABILITY = [
		["No loss of availability", 0],
		["Data can be restored quickly with no consequences for individuals", 0],
		["Data can be restored, but it will take some processing", 0],
		["Data is lost but can be supplied again by the individuals concerned", 0.25],
		["Data is permanently lost, with no backup and no way for individuals to supply it again", 0.5]
	];

	function optionLabels(pairs) { return pairs.map(function (p) { return p[0]; }); }
	function scoreOf(pairs, label) {
		for (var i = 0; i < pairs.length; i++) { if (pairs[i][0] === label) return pairs[i][1]; }
		return null;
	}

	var DPC_AGGRAVATING = [
		"Large volume of data about the same individual (in content or over an extended period)",
		"The individuals are children or otherwise vulnerable",
		"The individuals have special characteristics or public profiles (e.g. elected officials, police)",
		"The breach could lead to one or more further negative consequences"
	];
	var DPC_MITIGATING = [
		"The data is invalid, outdated or inaccurate, which makes it less significant",
		"The data is already publicly available",
		"The data does not reveal significant information about the individual"
	];

	var LIKELY_IMPACTS = [
		"No impact",
		"Mere inconvenience",
		"Loss of control over their own data",
		"Feeling of invasion of privacy",
		"Embarrassment or reputational damage",
		"Discrimination",
		"Financial loss",
		"Fraud",
		"Identity theft",
		"Loss of employment or opportunity",
		"Physical harm or a risk to safety"
	];

	/* -----------------------------------------------------------------
	 *  Alternative, optional cross-checks against two other published
	 *  breach-severity methods. Both sit alongside the ENISA score above
	 *  (which remains the tool's primary result) rather than replacing it.
	 * ----------------------------------------------------------------- */

	// EDPB Guidelines 01/2021 "Examples regarding Data Breach Notification":
	// 18 published example scenarios, each mapped by the EDPB itself to an
	// outcome. Matching one is a sanity check against the EDPB's own
	// published reasoning, not a scoring input.
	// The EDPB's own landing page for Guidelines 01/2021, which carries the
	// adopted final text in every EU language. Linked from the question step and
	// from the result so the assessor can read the case in the EDPB's words.
	var EDPB_SOURCE_URL = "https://www.edpb.europa.eu/our-work-tools/our-documents/guidelines/guidelines-012021-examples-regarding-personal-data-breach_en";

	var EDPB_CASES = [
		{ label: "Ransomware - properly backed up, no evidence of exfiltration (EDPB example, case 1)", outcome: "low" },
		{ label: "Ransomware - no proper backup in place (EDPB example, case 2)", outcome: "medium" },
		{ label: "Ransomware - backed up, no evidence of exfiltration, but in a hospital or similarly critical setting (EDPB example, case 3)", outcome: "context" },
		{ label: "Ransomware - no backup, with evidence of exfiltration (EDPB example, case 4)", outcome: "high" },
		{ label: "Exfiltration of job-application data from a website (EDPB example, case 5)", outcome: "high" },
		{ label: "Exfiltration of hashed passwords from a website (EDPB example, case 6)", outcome: "low" },
		{ label: "Credential-stuffing attack on a banking website (EDPB example, case 7)", outcome: "high" },
		{ label: "Exfiltration of business data by a former employee (EDPB example, case 8)", outcome: "medium" },
		{ label: "Accidental transmission of data to a trusted third party (EDPB example, case 9)", outcome: "low" },
		{ label: "Stolen device or media storing encrypted personal data (EDPB example, case 10)", outcome: "low" },
		{ label: "Stolen device or media storing unencrypted personal data (EDPB example, case 11)", outcome: "high" },
		{ label: "Stolen paper files containing sensitive data (EDPB example, case 12)", outcome: "high" },
		{ label: "Mail sent to the wrong recipient - no sensitive data involved (EDPB example, case 13)", outcome: "low" },
		{ label: "Sensitive personal data sent by mail to the wrong recipient (EDPB example, case 14)", outcome: "high" },
		{ label: "Personal data sent by mail to the wrong recipient (EDPB example, case 15)", outcome: "low" },
		{ label: "Mail sent to the wrong recipient - a further, separately published example (EDPB example, case 16)", outcome: "medium" },
		{ label: "Identity theft via social engineering (EDPB example, case 17)", outcome: "high" },
		{ label: "Email data exfiltrated via social engineering (EDPB example, case 18)", outcome: "high" }
	];
	var EDPB_OUTCOME_TEXT = {
		low: "Low risk - the EDPB's own example says notification is not required.",
		medium: "A risk identified - the EDPB's own example says to consider notifying the supervisory authority.",
		high: "High risk - the EDPB's own example says to consider notifying both the supervisory authority and the affected individuals.",
		context: "Context-dependent - the EDPB does not give this example a single answer; the setting changes the outcome, so it needs its own case-by-case judgement."
	};
	function edpbResult(a) {
		if (!a.edpbCase) return null;
		var found = null;
		EDPB_CASES.forEach(function (c) { if (c.label === a.edpbCase) found = c; });
		return found;
	}

	// AEPD (Spanish supervisory authority) published volume/type/impact
	// method: Score = V x T x I, with a separate 0-3 "threshold" count used
	// alongside the score to indicate notification. Volume reuses the
	// records-affected answer already given; type of data is derived from
	// the data categories already selected (sensitive under Art. 9/10, or
	// not); impact of disclosure is the one extra question this cross-check
	// asks for.
	var AEPD_VOLUME = {
		"Fewer than 100": 1,
		"100 to 1,000": 2,
		"1,000 to 100,000": 3,
		"100,000 to 1,000,000": 4,
		"More than 1,000,000": 5
	};
	var IMPACT_OPTIONS = [
		"No impact",
		"Controlled internal impact (stays within the organization)",
		"External impact (customers, suppliers, or other outside parties)",
		"Public impact (widely public, or freely accessible online)",
		"Not yet known"
	];
	var AEPD_IMPACT = {
		"No impact": 2,
		"Controlled internal impact (stays within the organization)": 4,
		"External impact (customers, suppliers, or other outside parties)": 6,
		"Public impact (widely public, or freely accessible online)": 8,
		"Not yet known": 10
	};
	var AEPD_SENSITIVE_CATEGORIES = [
		"Special category data (health, genetic, biometric data used to uniquely identify a person, racial or ethnic origin, religious or philosophical beliefs, political opinion, trade union membership, sex life or orientation)",
		"Criminal offence data"
	];
	function aepdResult(a) {
		var volume = AEPD_VOLUME[a.recordsAffected] || null;
		var categories = a.dataCategoriesAffected || [];
		var hasSensitive = categories.filter(function (c) { return AEPD_SENSITIVE_CATEGORIES.indexOf(c) !== -1; }).length > 0;
		var type = categories.length ? (hasSensitive ? 2 : 1) : null;
		var impact = AEPD_IMPACT[a.impactOfDisclosure] || null;
		if (volume === null || type === null || impact === null) return { scored: false };

		var score = volume * type * impact;
		var tV = volume > 3 ? 1 : 0;
		var tT = type > 1 ? 1 : 0;
		var tI = impact > 4 ? 1 : 0;
		var threshold = tV + tT + tI;
		return {
			scored: true,
			volume: volume, type: type, impact: impact, score: score, threshold: threshold,
			notifyAuthority: score > 20 && threshold >= 2,
			notifySubjects: score > 40 && threshold >= 2
		};
	}

	var INCIDENT_STEPS = [
		{
			key: "description",
			title: "Incident description",
			questions: [
				{ id: "name", type: "text", label: "Incident reference or short name" },
				{ id: "description", type: "textarea", label: "General description of what happened" },
				{ id: "incidentType", type: "select", label: "Incident type", options: [
					"Unauthorized disclosure of information",
					"Misdirected email",
					"Misdirected postal mail",
					"Lost or stolen device",
					"Lost or stolen paper records",
					"User account compromise",
					"Ransomware or malware",
					"Technical vulnerability or misconfiguration",
					"Insider misuse",
					"Third-party or supplier incident",
					"Other"
				], note: { label: "Describe the incident type", visibleIf: function (v) { return v === "Other"; } } }
			]
		},
		{
			key: "reporting",
			title: "Reporting & timing",
			questions: [
				{ id: "reporterOrigin", type: "select", label: "Was the incident reported by someone internal or external to the organization?", options: ["Internal", "External", "Unknown"],
					note: { label: "Describe the reporter's relationship to the organization", visibleIf: function (v) { return !!v; } } },
				{ id: "incidentLead", type: "text", label: "Who is leading the management of this incident?" },
				{ id: "initialReporter", type: "text", label: "Who first reported it? (include contact details if they are external)" },
				{ id: "contactPersons", type: "textarea", label: "Who can give further detail on the incident? Name, role and contact details." },
				{ id: "intakeChannel", type: "select", label: "How did the incident reach the privacy team?", options: [
					"Directly to the privacy team",
					"Via the legal team",
					"Via IT / security",
					"Via the IT service desk or ticketing system",
					"Via customer service",
					"Via a supplier or third party",
					"Other"
				], note: { label: "Describe the intake route", visibleIf: function (v) { return v === "Other"; } } },
				{ id: "dateOccurred", type: "date", label: "When did the incident first happen? (best estimate is fine)" },
				{ id: "dateDiscovered", type: "date", label: "When was it discovered or first reported?" },
				{ id: "dateQualified", type: "date", label: "When was it qualified as a personal data breach? (leave blank if it wasn't, or not yet)" }
			]
		},
		{
			key: "scope",
			title: "Scope & context",
			questions: [
				{ id: "jurisdictions", type: "multiselect", label: "Which countries or jurisdictions are affected?", options: COUNTRIES_REGIONS,
					note: { label: "Specify the other country or countries", visibleIf: function (v) { return (v || []).indexOf("Other") !== -1; } } },
				{ id: "functionalArea", type: "select", label: "In which functional area did the incident happen?", options: ["HR & People", "Marketing & Sales", "Customer Service", "Finance", "IT & Technology", "Supply Chain & Operations", "Legal & Compliance", "Other"],
					note: { label: "Specify the functional area", visibleIf: function (v) { return v === "Other"; } } },
				{ id: "thirdPartyIncident", type: "yesno", label: "Is this a third-party or supplier incident?",
					note: { label: "Describe the third party's role and what they have told you (no need to name them here)", visibleIf: function (v) { return v === "Yes"; } } },
				{ id: "processingActivities", type: "textarea", label: "Which processing activities in your RoPA does this relate to? (describe it here if you cannot find one)" },
				{ id: "systemsAffected", type: "yesno", label: "Does the incident involve one or more specific applications, systems or services?",
					note: { label: "Which systems or services are involved?", visibleIf: function (v) { return v === "Yes"; } } }
			]
		},
		{
			key: "cause",
			title: "Details & cause",
			questions: [
				{ id: "personalDataAffected", type: "yesno", label: "Was personal data exposed, altered or made unavailable - i.e. does this qualify as a personal data breach?" },
				{ id: "breachCategory", type: "multiselect", label: "Which category or categories of breach apply?", visibleIf: function (a) { return a.personalDataAffected === "Yes"; }, options: [
					"Confidentiality breach (unauthorized disclosure or access)",
					"Integrity breach (unauthorized or accidental alteration)",
					"Availability breach (accidental or unauthorized loss of access or destruction)"
				] },
				{ id: "rootCause", type: "select", label: "What was the root cause?", options: [
					"Human error",
					"Process failure or missing control",
					"Malicious external actor",
					"Malicious or negligent insider",
					"Technical or system failure",
					"Third-party or supplier failure",
					"Unknown / still under investigation",
					"Other"
				], note: { label: "Describe the root cause", visibleIf: function (v) { return !!v; } } },
				{ id: "intentional", type: "select", label: "Was the incident intentional or accidental?", options: ["Accidental", "Intentional", "Unknown"] },
				{ id: "recordsAffected", type: "select", label: "How many records are or could be affected?", options: [
					"Fewer than 100", "100 to 1,000", "1,000 to 100,000", "100,000 to 1,000,000", "More than 1,000,000", "Not yet known"
				] },
				{ id: "subjectsAffected", type: "select", label: "How many individuals are or could be affected?", options: [
					"1 to 10", "11 to 100", "101 to 1,000", "1,001 to 100,000", "More than 100,000", "Not yet known"
				] },
				{ id: "dataSubjectsAffected", type: "multiselect", label: "Whose personal data was exposed or potentially exposed?", options: DATA_SUBJECT_TYPES,
					visibleIf: function (a) { return a.personalDataAffected === "Yes"; },
					note: { label: "Specify the other data subjects", visibleIf: function (v) { return (v || []).indexOf("Other") !== -1; } } },
				{ id: "dataCategoriesAffected", type: "multiselect", label: "Which categories of personal data were exposed or potentially exposed?", options: DATA_CATEGORIES,
					visibleIf: function (a) { return a.personalDataAffected === "Yes"; },
					note: { label: "Specify the other data categories", visibleIf: function (v) { return (v || []).indexOf("Other") !== -1; } } },
				{ id: "externalSubjects", type: "yesno", label: "Are any of the affected individuals external to the organization (customers, consumers, candidates, suppliers, former staff)?",
					note: { label: "Who are they, and is the impact on them different?", visibleIf: function (v) { return v === "Yes"; } } },
				{ id: "externalImpactDifferent", type: "textarea", label: "Is the impact different for those external individuals, and what is being done to mitigate it for them?",
					visibleIf: function (a) { return a.externalSubjects === "Yes"; } },
				{ id: "disciplinary", type: "yesno", label: "Could the incident lead to disciplinary measures (e.g. repeat incidents or gross negligence)?",
					note: { label: "Explain", visibleIf: function (v) { return v === "Yes"; } } }
			]
		},
		{
			key: "dpc-data",
			title: "Severity 1 of 4 - data processing context",
			visibleIf: function (a) { return a.personalDataAffected === "Yes"; },
			intro: "For each data type involved, pick the statement that best fits. The highest single score sets the base data processing context (DPC).",
			questions: [
				{ id: "dpcSimple", type: "select", label: "Simple data - name, address, education, family status, professional experience, other biographical data", options: optionLabels(DPC_SIMPLE) },
				{ id: "dpcBehavioural", type: "select", label: "Behavioural data - location, traffic, preferences, habits, performance", options: optionLabels(DPC_BEHAVIOURAL) },
				{ id: "dpcFinancial", type: "select", label: "Financial data - income, tax, bank statements, investments, risk profile, card data", options: optionLabels(DPC_FINANCIAL) },
				{ id: "dpcSensitive", type: "select", label: "Special category data - health, racial or ethnic origin, political views, religious or philosophical beliefs, trade union membership, genetic or biometric data, sex life or orientation, criminal offences", options: optionLabels(DPC_SENSITIVE) }
			]
		},
		{
			key: "dpc-factors",
			title: "Severity 2 of 4 - adjusting factors",
			visibleIf: function (a) { return a.personalDataAffected === "Yes"; },
			intro: "The original methodology leaves the size of these adjustments to the assessor's judgement. This tool applies a consistent ±0.5 per selected factor so scores stay comparable - override it in your own record if your judgement differs.",
			questions: [
				{ id: "dpcAggravating", type: "multiselect", label: "Aggravating factors (each adds 0.5 to the data processing context)", options: DPC_AGGRAVATING,
					note: { label: "Any other aggravating factor - describe it (not scored automatically)", visibleIf: function () { return true; } } },
				{ id: "dpcMitigating", type: "multiselect", label: "Mitigating factors (each subtracts 0.5)", options: DPC_MITIGATING,
					note: { label: "Any other mitigating factor - describe it (not scored automatically)", visibleIf: function () { return true; } } }
			]
		},
		{
			key: "ei",
			title: "Severity 3 of 4 - ease of identification",
			visibleIf: function (a) { return a.personalDataAffected === "Yes"; },
			intro: "How easily can individuals be identified from the data involved? This is a correcting factor between 0.25 and 1 - the highest single value applies.",
			questions: [
				{ id: "eiName", type: "select", label: "Full name", options: optionLabels(EI_NAME) },
				{ id: "eiIdentifier", type: "select", label: "Unique identifier - national ID, social security or passport number", options: optionLabels(EI_ID) },
				{ id: "eiContact", type: "select", label: "Telephone number or home address", options: optionLabels(EI_CONTACT) },
				{ id: "eiEmail", type: "select", label: "Email address", options: optionLabels(EI_EMAIL) },
				{ id: "eiPicture", type: "select", label: "Picture or footage", options: optionLabels(EI_PICTURE) },
				{ id: "eiCode", type: "select", label: "Customer or employee number, code, initials or alias", options: optionLabels(EI_CODE) }
			]
		},
		{
			key: "cb",
			title: "Severity 4 of 4 - circumstances of the breach",
			visibleIf: function (a) { return a.personalDataAffected === "Yes"; },
			intro: "These add to the score. Pick the statement that fits for each type of security loss.",
			questions: [
				{ id: "cbConfidentiality", type: "select", label: "Loss of confidentiality", options: optionLabels(CB_CONFIDENTIALITY) },
				{ id: "cbIntegrity", type: "select", label: "Loss of integrity", options: optionLabels(CB_INTEGRITY) },
				{ id: "cbAvailability", type: "select", label: "Loss of availability", options: optionLabels(CB_AVAILABILITY) },
				{ id: "cbMalicious", type: "yesno", label: "Was the breach the result of deliberate action intended to harm the organization or the individuals? (adds 0.5)" }
			]
		},
		{
			key: "cross-check",
			title: "Optional - cross-check against other published methods",
			visibleIf: function (a) { return a.personalDataAffected === "Yes"; },
			intro: "The ENISA score is this tool's primary result. These two are independent, separately published methods you can optionally line up against it - leave either blank to skip it.",
			sources: [{ label: "EDPB Guidelines 01/2021, the 18 worked examples", url: EDPB_SOURCE_URL }],
			questions: [
				{ id: "impactOfDisclosure", type: "select", label: "AEPD method - if this data got out, what would the impact of disclosure be? (Combines with the records-affected and data-category answers already given, to score volume × type × impact per the Spanish supervisory authority's published guide.)", options: IMPACT_OPTIONS },
				{ id: "edpbCase", type: "select", label: "EDPB method - does one of the EDPB's own published example breaches closely match this one? Pick the closest, if any.", options: EDPB_CASES.map(function (c) { return c.label; }) }
			]
		},
		{
			key: "communications",
			title: "Communications & mitigation",
			questions: [
				{ id: "complaints", type: "yesno", label: "Have any individuals complained about the incident?",
					note: { label: "Summarize the complaints", visibleIf: function (v) { return v === "Yes"; } } },
				{ id: "madePublic", type: "yesno", label: "Has the incident become public (media, social media)?",
					note: { label: "Where, and what has been said?", visibleIf: function (v) { return v === "Yes"; } } },
				{ id: "likelyImpact", type: "multiselect", label: "What is the likely or potential impact on the individuals? Select all that apply.", options: LIKELY_IMPACTS,
					visibleIf: function (a) { return a.personalDataAffected === "Yes"; } },
				{ id: "communicatedToSubjects", type: "select", label: "Has there been any communication with the affected individuals?", options: [
					"Yes",
					"Not yet, but planned",
					"No - not yet decided",
					"No - we will not communicate",
					"Not applicable"
				],
					note: { label: "What was communicated, and when?", visibleIf: function (v) { return !!v; } } },
				{ id: "mitigationActions", type: "textarea", label: "What actions have been taken to contain the breach or reduce the impact on individuals?" },
				{ id: "lessonsLearned", type: "textarea", label: "Lessons learned and follow-up actions" }
			]
		},
		{
			key: "notification",
			title: "Notification",
			visibleIf: function (a) { return a.personalDataAffected === "Yes"; },
			intro: "Record the decision actually taken and when. The clock for notifying the supervisory authority runs from the moment the incident was qualified as a personal data breach, not from when it was discovered.",
			questions: [
				{ id: "notifyAuthority", type: "select", label: "Will you notify the supervisory authority?", options: ["Yes", "No", "Not yet decided"],
					note: { label: function (v) { return v === "No" ? "Record the reasoning - a decision not to notify has to be defensible" : "Which authority or authorities?"; }, visibleIf: function (v) { return !!v; } } },
				{ id: "notificationDate", type: "date", label: "When was the notification submitted? (leave blank if not yet)",
					visibleIf: function (a) { return a.notifyAuthority === "Yes"; } },
				{ id: "notificationDelay", type: "yesno", label: "Was the notification later than 72 hours after the breach was qualified?",
					visibleIf: function (a) { return a.notifyAuthority === "Yes"; },
					note: { label: "Give the reasoned justification for the delay - this must accompany the notification", visibleIf: function (v) { return v === "Yes"; } } },
				{ id: "phasedNotification", type: "yesno", label: "Was the notification made in phases?",
					visibleIf: function (a) { return a.notifyAuthority === "Yes"; },
					note: { label: "Date of the first notification, and the deadline communicated for the final one", visibleIf: function (v) { return v === "Yes"; } } },
				{ id: "notifySubjects", type: "select", label: "Will you notify the affected individuals?", options: ["Yes", "No", "Not yet decided", "Not applicable"],
					note: { label: function (v) { return v === "No" ? "Record why - e.g. the data was unintelligible, or measures since taken make the high risk unlikely" : "How and when will they be told?"; }, visibleIf: function (v) { return !!v; } } }
			]
		}
	];

	function severityBand(se) {
		if (se < 2) return { label: "Low", key: "low",
			meaning: "Individuals either will not be affected, or may meet minor inconveniences they will overcome without real difficulty.",
			dpa: false, subjects: false };
		if (se < 3) return { label: "Medium", key: "medium",
			meaning: "Individuals may meet significant inconveniences they can overcome despite some difficulty (extra costs, denial of access to services, stress, minor ailments).",
			dpa: true, subjects: false };
		if (se < 4) return { label: "High", key: "high",
			meaning: "Individuals may meet significant consequences they should be able to overcome, but only with serious difficulty (misappropriation of funds, blacklisting, property damage, loss of employment, worsening health).",
			dpa: true, subjects: true };
		return { label: "Very High", key: "veryhigh",
			meaning: "Individuals may meet significant or irreversible consequences they may not overcome (substantial debt, inability to work, long-term psychological or physical harm).",
			dpa: true, subjects: true };
	}

	function incidentResult(a) {
		if (a.personalDataAffected !== "Yes") {
			return {
				na: true,
				factors: [{ title: "No personal data breach identified", detail: "On your answers this is a security or operational incident that did not expose, alter or destroy personal data, so no breach severity score applies. Record it, and re-assess if new information shows personal data was involved after all.", severity: "low" }]
			};
		}

		// --- DPC: highest applicable data-category score, plus adjustments ---
		var catInputs = [
			{ id: "dpcSimple", name: "Simple data", pairs: DPC_SIMPLE },
			{ id: "dpcBehavioural", name: "Behavioural data", pairs: DPC_BEHAVIOURAL },
			{ id: "dpcFinancial", name: "Financial data", pairs: DPC_FINANCIAL },
			{ id: "dpcSensitive", name: "Special category data", pairs: DPC_SENSITIVE }
		];
		var baseDpc = 0, dpcDriver = null;
		catInputs.forEach(function (cat) {
			var s = scoreOf(cat.pairs, a[cat.id]);
			if (s !== null && s > baseDpc) { baseDpc = s; dpcDriver = { name: cat.name, score: s, statement: a[cat.id] }; }
		});
		var aggravating = (a.dpcAggravating || []).length;
		var mitigating = (a.dpcMitigating || []).length;
		var rawDpc = baseDpc + (aggravating * 0.5) - (mitigating * 0.5);
		// The methodology caps the data processing context at 4, so adjustments
		// move the score within that range rather than beyond it.
		var dpc = Math.max(0, Math.min(4, rawDpc));
		var dpcCapped = rawDpc > 4;

		// --- EI: highest applicable identifier value (correcting factor) ---
		var eiInputs = [
			{ id: "eiName", name: "Full name", pairs: EI_NAME },
			{ id: "eiIdentifier", name: "Unique identifier", pairs: EI_ID },
			{ id: "eiContact", name: "Phone number or home address", pairs: EI_CONTACT },
			{ id: "eiEmail", name: "Email address", pairs: EI_EMAIL },
			{ id: "eiPicture", name: "Picture or footage", pairs: EI_PICTURE },
			{ id: "eiCode", name: "Customer/employee number or alias", pairs: EI_CODE }
		];
		var ei = 0, eiDriver = null;
		eiInputs.forEach(function (f) {
			var s = scoreOf(f.pairs, a[f.id]);
			if (s !== null && s > ei) { ei = s; eiDriver = { name: f.name, score: s, statement: a[f.id] }; }
		});
		var noIdentifierSelected = ei === 0;
		if (noIdentifierSelected) ei = 0.25; // methodology floor

		// --- CB: circumstances add up ---
		var cbParts = [];
		var cbInputs = [
			{ id: "cbConfidentiality", name: "Loss of confidentiality", pairs: CB_CONFIDENTIALITY },
			{ id: "cbIntegrity", name: "Loss of integrity", pairs: CB_INTEGRITY },
			{ id: "cbAvailability", name: "Loss of availability", pairs: CB_AVAILABILITY }
		];
		var cb = 0;
		cbInputs.forEach(function (f) {
			var s = scoreOf(f.pairs, a[f.id]);
			if (s) { cb += s; cbParts.push({ name: f.name, score: s, statement: a[f.id] }); }
		});
		if (a.cbMalicious === "Yes") { cb += 0.5; cbParts.push({ name: "Malicious intent", score: 0.5, statement: "The breach resulted from deliberate action" }); }

		var se = (dpc * ei) + cb;
		var band = severityBand(se);
		var edpb = edpbResult(a);
		var aepd = aepdResult(a);
		var rBase = { dpc: dpc, ei: ei, cb: cb, se: se, band: band, cbParts: cbParts, dpcDriver: dpcDriver, noIdentifierSelected: noIdentifierSelected, edpb: edpb, aepd: aepd };

		return {
			na: false,
			dpc: dpc, baseDpc: baseDpc, aggravating: aggravating, mitigating: mitigating, dpcDriver: dpcDriver, dpcCapped: dpcCapped,
			ei: ei, eiDriver: eiDriver, noIdentifierSelected: noIdentifierSelected,
			cb: cb, cbParts: cbParts,
			se: se, band: band,
			edpb: edpb, aepd: aepd,
			factors: incidentFactors(a, rBase)
		};
	}

	function fmt(n) { return (Math.round(n * 100) / 100).toFixed(2); }

	function incidentFactors(a, r) {
		var f = [];

		if (r.band.dpa) {
			f.push({ title: "Notification to the supervisory authority indicated", detail: "At this severity the methodology points to notifying the supervisory authority. Under GDPR Art. 33 that must happen without undue delay and, where feasible, within 72 hours of becoming aware - with a reasoned justification recorded if you go beyond it.", severity: "high" });
		} else {
			f.push({ title: "Notification not indicated by the score alone", detail: "The score does not by itself point to notification. Art. 33 still requires you to document the breach, the reasoning, and the effects - a decision not to notify has to be defensible on the record.", severity: "low" });
		}
		if (r.band.subjects) {
			f.push({ title: "Communication to affected individuals indicated", detail: "At this severity individuals should normally be told without undue delay under GDPR Art. 34, unless the data was unintelligible to unauthorized parties (e.g. strong encryption) or you have since taken measures that make the high risk unlikely to materialise.", severity: "high" });
		}

		if (r.dpcDriver && r.dpcDriver.score >= 3) {
			f.push({ title: "Data type is driving the score", detail: r.dpcDriver.name + " set the base context at " + fmt(r.dpcDriver.score) + " of a possible 4. This is the single biggest lever in the calculation, because it is multiplied by the ease of identification.", severity: r.dpcDriver.score >= 4 ? "high" : "medium" });
		}
		if (r.noIdentifierSelected) {
			f.push({ title: "No identifier type selected - ease of identification defaulted to its floor", detail: "The correcting factor was set to its minimum of 0.25. If any identifier (name, email, ID number, image, account reference) was in fact exposed, go back and select it - the score will rise, potentially by a lot.", severity: "medium" });
		}
		if (r.ei === 1) {
			f.push({ title: "Individuals are directly identifiable", detail: "The ease of identification is at its maximum, so the data context score passes through to the result undiluted. Pseudonymisation or separating identifiers from the payload is what reduces this on future processing.", severity: "medium" });
		}

		r.cbParts.forEach(function (p) {
			if (p.name === "Loss of confidentiality" && p.score === 0.5) {
				f.push({ title: "Recipients unknown or uncooperative", detail: "This adds 0.5. If you can identify the recipients and confirm they have deleted the data or are cooperating, this drops to 0.25 - and to 0 where there is no evidence anyone accessed it.", severity: "high" });
			}
			if (p.name === "Loss of availability" && p.score === 0.5) {
				f.push({ title: "Data permanently unavailable", detail: "This adds 0.5. Restorable backups, or the ability for individuals to supply the data again, is what reduces this component.", severity: "high" });
			}
			if (p.name === "Loss of integrity" && p.score === 0.5) {
				f.push({ title: "Altered data cannot be recovered", detail: "This adds 0.5. Recoverable originals reduce it to 0.25, and to 0 where unaltered records remain available.", severity: "high" });
			}
			if (p.name === "Malicious intent") {
				f.push({ title: "Deliberate action involved", detail: "Malicious intent adds a fixed 0.5 and cannot be mitigated after the fact. It also tends to raise regulator and individual expectations about how quickly you communicate.", severity: "high" });
			}
		});

		if (a.externalSubjects === "Yes") {
			f.push({ title: "External individuals affected", detail: "Consumers, customers, candidates or former staff usually have less visibility and fewer internal routes to remedy than employees, which weighs towards communicating even at borderline scores.", severity: "medium" });
		}
		if ((a.dpcAggravating || []).indexOf("The individuals are children or otherwise vulnerable") !== -1) {
			f.push({ title: "Vulnerable individuals involved", detail: "Regulators consistently treat breaches affecting children or vulnerable people as higher risk than the arithmetic alone suggests. Treat the score as a floor, not a ceiling.", severity: "high" });
		}
		if (a.madePublic === "Yes") {
			f.push({ title: "Incident is already public", detail: "Public exposure raises the practical risk to individuals and usually shortens the window for proactive communication, regardless of the calculated band.", severity: "medium" });
		}
		if (a.complaints === "Yes") {
			f.push({ title: "Individuals have already complained", detail: "Complaints often precede a supervisory-authority query. Make sure the incident record, the reasoning behind your notification decision, and your response to each complainant are consistent.", severity: "medium" });
		}
		if (a.recordsAffected === "Not yet known" || a.subjectsAffected === "Not yet known") {
			f.push({ title: "Scale still unknown", detail: "Volume is not part of the ENISA formula, but it drives regulator interest and the practicality of individual notification. Re-run this assessment once the numbers are confirmed.", severity: "medium" });
		}
		if (a.thirdPartyIncident === "Yes") {
			f.push({ title: "Third-party incident", detail: "Where the third party is your processor, your notification clock starts when you become aware - not when they finish investigating. Check the breach-notification terms in the contract and record what they told you and when.", severity: "medium" });
		}
		if (a.rootCause === "Unknown / still under investigation") {
			f.push({ title: "Root cause not yet established", detail: "You can and should notify on the basis of what you know, in phases if necessary, rather than waiting for a complete picture.", severity: "medium" });
		}
		if (!a.mitigationActions) {
			f.push({ title: "No mitigation actions recorded", detail: "Measures taken after the breach can reduce the residual risk to individuals, and are explicitly relevant to whether communication under Art. 34 is required. Record them.", severity: "low" });
		}

		// --- The 72-hour clock, which runs from qualification as a breach ---
		var qualified = parseDate(a.dateQualified);
		if (qualified) {
			var deadline = new Date(qualified.getTime() + 72 * 3600 * 1000);
			var submitted = parseDate(a.notificationDate);
			var deadlineStr = deadline.toLocaleDateString();
			if (a.notifyAuthority === "Yes" && submitted) {
				if (submitted.getTime() > deadline.getTime()) {
					f.push({ title: "Notification submitted after the 72-hour deadline", detail: "The breach was qualified on " + qualified.toLocaleDateString() + ", making the deadline " + deadlineStr + ", and the notification went in on " + submitted.toLocaleDateString() + ". A late notification must be accompanied by a reasoned justification for the delay.", severity: "high" });
				} else {
					f.push({ title: "Notification within the 72-hour deadline", detail: "Qualified " + qualified.toLocaleDateString() + ", deadline " + deadlineStr + ", submitted " + submitted.toLocaleDateString() + ".", severity: "low" });
				}
			} else if (r.band.dpa) {
				f.push({ title: "Notification deadline: " + deadlineStr, detail: "72 hours from the moment the incident was qualified as a personal data breach (" + qualified.toLocaleDateString() + "). If you cannot supply everything by then, notify in phases rather than waiting.", severity: "high" });
			}
		} else if (r.band.dpa) {
			f.push({ title: "No qualification date recorded", detail: "The 72-hour clock runs from when the incident was qualified as a personal data breach, so without that date the deadline cannot be evidenced. Record it.", severity: "medium" });
		}
		if (a.notificationDelay === "Yes" && !a.notificationDelayNote) {
			f.push({ title: "Delay recorded without a justification", detail: "Art. 33(1) requires a late notification to be accompanied by the reasons for the delay. Write them down here.", severity: "high" });
		}

		// --- Recorded decision vs what the score indicates ---
		if (r.band.dpa && a.notifyAuthority === "No") {
			f.push({ title: "Decision not to notify conflicts with the severity score", detail: "The score puts this in the " + r.band.label.toLowerCase() + " band, which indicates notifying the supervisory authority, but the record says you will not. That is a defensible position only if the reasoning is written down and stands on its own - make sure it is.", severity: "high" });
		}
		if (r.band.subjects && (a.notifySubjects === "No" || a.notifySubjects === "Not applicable")) {
			f.push({ title: "Individuals not being told despite a high-risk score", detail: "Art. 34 allows this only where the data was unintelligible to unauthorized parties, where measures since taken make the high risk unlikely to materialise, or where it would take disproportionate effort (in which case a public communication is required instead). Record which applies.", severity: "high" });
		}
		if (!r.band.dpa && a.notifyAuthority === "Yes") {
			f.push({ title: "Notifying although the score does not require it", detail: "Nothing wrong with notifying anyway, but note the score does not compel it - record why you chose to, so the decision is consistent with how you handle similar incidents.", severity: "low" });
		}
		if (a.notifyAuthority === "Not yet decided" || a.notifySubjects === "Not yet decided") {
			f.push({ title: "Notification decision still open", detail: "The 72-hour clock does not pause while the decision is being made. Set a time to close it out, and notify in phases if the picture is still incomplete.", severity: "medium" });
		}

		var impacts = (a.likelyImpact || []).filter(function (i) { return i !== "No impact" && i !== "Mere inconvenience"; });
		if (impacts.length) {
			f.push({ title: "Material impacts identified for individuals", detail: "You recorded: " + impacts.join(", ").toLowerCase() + ". These are what the notification to individuals has to describe in plain language, along with what they can do about it.", severity: impacts.length > 2 ? "high" : "medium" });
		}

		// --- Cross-check against the AEPD and EDPB methods, where answered ---
		if (r.aepd && r.aepd.scored) {
			var aepdAuthority = r.aepd.notifyAuthority, aepdSubjects = r.aepd.notifySubjects;
			if (aepdAuthority !== r.band.dpa || aepdSubjects !== r.band.subjects) {
				f.push({ title: "AEPD method points to a different notification outcome", detail: "The AEPD volume × type × impact method (score " + fmt(r.aepd.score) + ", threshold " + r.aepd.threshold + " of 3) indicates " + (aepdSubjects ? "notifying both the supervisory authority and individuals" : (aepdAuthority ? "notifying the supervisory authority" : "no notification")) + ", where the ENISA score here indicates " + (r.band.subjects ? "notifying both" : (r.band.dpa ? "notifying the authority only" : "no notification")) + ". Worth a second look before you finalise the decision.", severity: "medium" });
			}
		}
		if (r.edpb) {
			var edpbHigh = r.edpb.outcome === "high", edpbLow = r.edpb.outcome === "low";
			if ((edpbHigh && !r.band.subjects) || (edpbLow && r.band.dpa)) {
				f.push({ title: "EDPB published example points to a different outcome", detail: "The closest EDPB example you selected is treated by the EDPB as " + (edpbHigh ? "high risk (notify both the authority and individuals)" : "low risk (no notification required)") + ", which " + (edpbHigh ? "goes further than" : "is more lenient than") + " what the ENISA score alone indicates here. Treat it as a prompt to double-check, not as an override.", severity: "medium" });
			}
		}
		return f;
	}

	// Dates come from date inputs as YYYY-MM-DD; anything else is ignored.
	function parseDate(v) {
		if (!v) return null;
		var d = new Date(v);
		return isNaN(d.getTime()) ? null : d;
	}

	/* =================================================================
	 *  FULL DPIA (Data Protection Impact Assessment)
	 *
	 *  Runs when the Privacy Assessment indicates a DPIA is needed.
	 *  Structure follows a standard full-DPIA template: scoping, the
	 *  Art. 35(3) / WP248 trigger screening, necessity & proportionality,
	 *  data subject rights, assets and transfers, then a risk assessment
	 *  built on the three classic feared events (illegitimate access,
	 *  unwanted modification, data disappearance) scored on the CNIL
	 *  severity and likelihood scales, and finally the controls in place.
	 * ================================================================= */




	var RISK_SOURCES = [
		"Internal staff acting accidentally",
		"Internal staff acting deliberately",
		"External people acting accidentally",
		"External people acting deliberately",
		"A supplier, processor or subcontractor",
		"Hardware (device, media, network equipment)",
		"Software (application, operating system, misconfiguration)",
		"Non-human sources (fire, flood, power loss, malware outbreak)"
	];

	var THREATS = [
		"Account or password theft",
		"Phishing or social engineering",
		"Malware or ransomware",
		"Lost or stolen device or media with unencrypted content",
		"Unauthorized physical access to a device or location",
		"System failure exposing stored data",
		"Excessive or stale access rights",
		"Data sent to the wrong recipient",
		"Insecure data extract, export or interface",
		"Fraudulent or malicious data subject request",
		"Backup failure or accidental deletion",
		"Supplier or subcontractor security failure"
	];

	// CNIL scales. Index order matters - it drives the risk matrix.
	var SEVERITY_SCALE = [
		"Negligible - no impact, or a mere inconvenience individuals will overcome without difficulty",
		"Limited - significant inconveniences individuals can overcome despite a few difficulties",
		"Significant - significant consequences individuals should overcome, but with serious difficulties",
		"Maximum - significant or irreversible consequences individuals may not overcome"
	];
	var LIKELIHOOD_SCALE = [
		"Negligible - it does not seem possible for the identified risk sources to realise the threat",
		"Limited - it seems difficult for the identified risk sources to realise the threat",
		"Significant - it seems possible for the identified risk sources to realise the threat",
		"Maximum - it seems extremely easy for the identified risk sources to realise the threat"
	];


	// Harms to individuals, for the Art. 35(7)(c) assessment of risks to
	// rights and freedoms. Wider than security: most of these can happen with
	// no breach at all.
	var HARMS_TO_INDIVIDUALS = [
		"Loss of confidentiality, or of control over personal data",
		"Identity theft, fraud or financial loss",
		"Discrimination, unfair treatment or exclusion",
		"Decisions based on inaccurate or incomplete data",
		"Loss of access to employment, services, opportunities or benefits",
		"Excessive monitoring, profiling or surveillance",
		"Manipulation, loss of autonomy or a chilling effect on behaviour",
		"Reputational damage, embarrassment or distress",
		"Physical harm or a threat to personal safety",
		"Exposure of sensitive information",
		"Inability to exercise data protection rights",
		"Use of data beyond what individuals would reasonably expect",
		"Re-identification of anonymised or pseudonymised data",
		"Unauthorised access, disclosure, alteration, loss or destruction",
		"Inappropriate automated decisions, or over-reliance on AI-generated outputs",
		"Disproportionate effect on vulnerable individuals or particular groups",
		"Other"
	];

	// Harms that point to a specific measure. If the harm is selected and the
	// measure is neither implemented nor planned, the result says so.
	var HARM_MEASURE_CHECKS = [
		{ harm: "Inappropriate automated decisions, or over-reliance on AI-generated outputs", measures: ["Human review of automated or AI-supported outputs"],
			title: "Automated or AI-driven harm without human review", detail: "You identified harm from automated decisions or over-reliance on AI outputs, but no human review of those outputs is implemented or planned. Meaningful review, by someone with the authority and information to override the output, is the measure regulators look for first." },
		{ harm: "Disproportionate effect on vulnerable individuals or particular groups", measures: ["Measures tailored to employees or other vulnerable individuals"],
			title: "Harm to vulnerable groups without tailored measures", detail: "Generic controls rarely address an effect that falls harder on one group. Record what is done specifically for them." },
		{ harm: "Re-identification of anonymised or pseudonymised data", measures: ["Pseudonymisation", "Anonymisation or aggregation for secondary uses"],
			title: "Re-identification risk without de-identification measures", detail: "Re-identification is listed as a harm, but no pseudonymisation, anonymisation or aggregation is recorded. Either the harm does not apply or the measure is missing." },
		{ harm: "Excessive monitoring, profiling or surveillance", measures: ["Restrictions on profiling, monitoring or automated decisions", "Data minimisation (unnecessary fields removed)"],
			title: "Monitoring or profiling harm without restrictions", detail: "Excessive monitoring is listed as a harm, but no restriction on profiling or monitoring and no data minimisation is recorded." },
		{ harm: "Inability to exercise data protection rights", measures: ["Mechanisms for individuals to exercise their rights"],
			title: "Rights harm without a rights mechanism", detail: "You identified that individuals may be unable to exercise their rights, but no mechanism for them to do so is implemented or planned." }
	];

	// Builds one feared-event step; the three events differ only in wording.
	function fearedEventStep(key, title, eventName, intro, prefix) {
		return {
			key: key,
			title: title,
			intro: intro,
			questions: [
				{ id: prefix + "Sources", type: "multiselect", label: "Which risk sources could cause " + eventName + "?", options: RISK_SOURCES },
				{ id: prefix + "Threats", type: "multiselect", label: "Which threats are realistic for this processing?", options: THREATS },
				{ id: prefix + "Impact", type: "textarea", label: "What would the impact on individuals be if this happened?" },
				{ id: prefix + "Severity", type: "select", label: "Severity - how serious would the impact on individuals be?", options: SEVERITY_SCALE },
				{ id: prefix + "Likelihood", type: "select", label: "Likelihood: how easily could this happen with the controls already implemented? Do not count planned controls.", options: LIKELIHOOD_SCALE }
			]
		};
	}

	var DPIA_STEPS = [
		{
			key: "scoping",
			title: "Scope of the processing",
			questions: [
				{ id: "name", type: "text", label: "Processing activity or project name" },
				{ id: "description", type: "textarea", label: "Describe the processing: what it does, for whom, and why it is needed" },
				{ id: "changeType", type: "select", label: "Is this a new activity or a change to an existing one?", options: ["New activity", "Changed activity", "Not sure"] },
				{ id: "goLiveDate", type: "date", label: "Planned go-live date (leave blank if not set)" },
				{ id: "countries", type: "multiselect", label: "Which countries or regions does the processing cover?", options: COUNTRIES_REGIONS,
					note: { label: "Specify the other country or countries", visibleIf: function (v) { return (v || []).indexOf("Other") !== -1; } } },
				{ id: "controllerRole", type: "select", label: "What is your organization's role?", options: ["Controller", "Joint controller", "Processor", "Not sure"] },
				{ id: "businessArea", type: "select", label: "Which business area owns this?", options: ["HR & People", "Marketing & Sales", "Customer Service", "Finance", "IT & Technology", "Supply Chain & Operations", "Legal & Compliance", "Other"],
					note: { label: "Specify the business area", visibleIf: function (v) { return v === "Other"; } } }
			]
		},
		{
			key: "triggers",
			title: "Why a DPIA is needed",
			intro: "These are the Art. 35(3) criteria as expanded by the European guidance. Meeting two or more normally means a DPIA is required; one may still warrant it depending on the processing.",
			questions: [
				{ id: "dpiaTriggers", type: "multiselect", label: "Which criteria does this processing meet?", options: DPIA_TRIGGERS,
					note: { label: "Any national blacklist/whitelist entry or sector-specific requirement that applies", visibleIf: function () { return true; } } },
				{ id: "triggerContext", type: "textarea", label: "Which specific aspect of the processing makes it high risk? Name the feature or combination of factors, who it affects, and why it could interfere with their rights or reasonable expectations. Do not repeat the full processing description." }
			]
		},
		{
			key: "necessity",
			title: "Necessity & proportionality",
			intro: "Art. 35(7)(b) requires an assessment of whether the processing is necessary and proportionate to its purpose. Describe it in your own words - these narratives are the substance of the DPIA.",
			questions: [
				{ id: "purposes", type: "textarea", label: "What are the specified, explicit and legitimate purposes of the processing?" },
				{ id: "legalBasis", type: "multiselect", label: "Which lawful basis or bases apply (Art. 6)?", options: ART6_BASES },
				{ id: "specialCategory", type: "yesno", label: "Does the processing involve special category or criminal offence data?" },
				{ id: "art9Condition", type: "select", label: "Which Art. 9 condition applies?", options: ["Not applicable - no special category data"].concat(ART9_CONDITIONS), visibleIf: function (a) { return a.specialCategory === "Yes"; } },
				{ id: "legitimacy", type: "textarea", label: "Legitimacy - why is this processing lawful, fair and justified for these purposes?" },
				{ id: "proportionality", type: "textarea", label: "Proportionality - why is the data adequate, relevant and limited to what is necessary? What less intrusive alternatives were considered?" },
				{ id: "dataQuality", type: "textarea", label: "Data quality - how is the data kept accurate and up to date?" },
				{ id: "retentionDefined", type: "select", label: "Is a retention period defined and documented for every purpose?", options: ["Yes", "Partially", "No"],
					note: { label: "Specify the retention period(s) and how deletion is enforced", visibleIf: function (v) { return !!v; } } },
				{ id: "deIdentification", type: "select", label: "Is the data de-identified in any way?", options: ["Anonymised", "Pseudonymised", "Partially - some fields only", "No", "Not possible for this purpose"] }
			]
		},
		{
			key: "rights",
			title: "Transparency & individual rights",
			questions: [
				{ id: "noticeInPlace", type: "yesno", label: "Are individuals informed through a privacy notice that covers this processing?",
					note: { label: function (v) { return v === "Yes" ? "Where is the notice published, and when is it shown?" : "What is the plan and timeline for informing individuals?"; }, visibleIf: function (v) { return !!v; } } },
				{ id: "transparency", type: "textarea", label: "Transparency - what are individuals told, and when?" },
				{ id: "consentMechanism", type: "select", label: "If consent is a basis, how is it captured and withdrawn?", options: [
					"Not applicable - consent is not a basis here",
					"Captured explicitly, and can be withdrawn as easily as it was given",
					"Captured, but withdrawal is harder than giving it",
					"Not yet implemented"
				] },
				{ id: "rightsAccess", type: "yesno", label: "Can access and portability requests be fulfilled for this processing?",
					note: { label: "How, and what is the gap if not?", visibleIf: function (v) { return v === "No"; } } },
				{ id: "rightsErasure", type: "yesno", label: "Can rectification and erasure requests be fulfilled?",
					note: { label: "How, and what is the gap if not?", visibleIf: function (v) { return v === "No"; } } },
				{ id: "rightsObject", type: "yesno", label: "Can restriction and objection requests be fulfilled?",
					note: { label: "How, and what is the gap if not?", visibleIf: function (v) { return v === "No"; } } },
				{ id: "viewsSought", type: "select", label: "Have the views of the individuals affected, or their representatives, been sought? (Art. 35(9))", options: ["Yes", "Not appropriate for this processing", "Not yet", "Not sure"],
					note: { label: function (v) { return v === "Yes" ? "How were views gathered, and what changed as a result?" : "Record why"; }, visibleIf: function (v) { return v === "Yes" || v === "Not appropriate for this processing"; } } }
			]
		},
		{
			key: "assets",
			title: "Systems, suppliers & transfers",
			questions: [
				{ id: "assets", type: "textarea", label: "Which systems, applications or physical assets hold or process the data?" },
				{ id: "processorsInvolved", type: "yesno", label: "Are any processors, suppliers or subcontractors involved?",
					note: { label: "What do they do, and is a data processing agreement in place?", visibleIf: function (v) { return v === "Yes"; } } },
				{ id: "hostingLocation", type: "select", label: "Where is the data hosted?", options: ["Within the home country", "Within the home region (e.g. EEA)", "Outside the home region", "Mixed", "Not sure"] },
				{ id: "transfersOutside", type: "select", label: "Is personal data transferred outside your home region?", options: ["No", "Yes", "Not sure"] },
				{ id: "transferMechanism", type: "multiselect", label: "Which transfer mechanism applies?", visibleIf: function (a) { return a.transfersOutside === "Yes"; }, options: [
					"Adequacy decision",
					"EU-US Data Privacy Framework",
					"Standard contractual clauses",
					"Binding corporate rules",
					"Derogation for a specific situation",
					"None identified yet"
				] },
				{ id: "tiaDone", type: "yesno", label: "Has a transfer impact assessment been completed?", visibleIf: function (a) { return tiaNeeded(a.transfersOutside, a.transferMechanism); },
					note: { label: "What supplementary measures were identified?", visibleIf: function (v) { return v === "Yes"; } } }
			]
		},
		{
			key: "harms",
			title: "Risks to individuals",
			intro: "Art. 35(7)(c) asks for the risks to the rights and freedoms of individuals, which is wider than security. Record the reasonably foreseeable consequences for the people whose data this is, then rate the worst credible case as if no safeguards were in place. The three security risks that follow are rated separately, against the controls already implemented.",
			questions: [
				{ id: "harms", type: "multiselect", label: "How could the processing adversely affect individuals?", options: HARMS_TO_INDIVIDUALS,
					note: { label: "Specify the other harm", visibleIf: function (v) { return (v || []).indexOf("Other") !== -1; } } },
				{ id: "harmsDetail", type: "textarea", label: "Describe how each selected harm could arise in this processing, and who it would fall on." },
				{ id: "inherentSeverity", type: "select", label: "Inherent severity: how serious would the impact be before any mitigation? Consider sensitivity, permanence, reversibility, the number and vulnerability of people affected, and whether several minor effects combine.", options: SEVERITY_SCALE },
				{ id: "inherentLikelihood", type: "select", label: "Inherent likelihood: how likely is it before any mitigation? Consider scale, frequency, third parties and transfers, reliance on manual steps, new technology, and how attractive the data is.", options: LIKELIHOOD_SCALE },
				{ id: "inherentJustification", type: "textarea", label: "Justify both ratings from the evidence you have." }
			]
		},
		fearedEventStep("risk-access", "Risk 1 of 3 - illegitimate access to data", "unauthorized people to see the data",
			"The first of the three feared events: someone who should not see the data gains access to it.", "access"),
		fearedEventStep("risk-modification", "Risk 2 of 3 - unwanted modification of data", "the data to be changed without authorization",
			"The second feared event: the data is altered, corrupted or replaced when it should not be.", "modif"),
		fearedEventStep("risk-disappearance", "Risk 3 of 3 - data disappearance", "the data to be lost or become unavailable",
			"The third feared event: the data is deleted, lost or cannot be accessed when it is needed.", "disap"),
		{
			key: "mitigations",
			title: "Mitigation measures",
			intro: "Record implemented and planned measures separately. A planned measure does not lower the security ratings above. It can count towards the residual rating on the next step, but the result then flags that the rating depends on work not yet done.",
			questions: [
				{ id: "controlsInPlace", type: "multiselect", label: "Which measures are already implemented and operating?", options: DPIA_CONTROLS,
					note: { label: "Any other implemented measure worth recording", visibleIf: function () { return true; } } },
				{ id: "controlsPlanned", type: "multiselect", label: "Which measures are planned but not yet implemented?", options: DPIA_CONTROLS,
					note: { label: "For each planned measure, who owns it and when will it be in place?", visibleIf: function (v) { return (v || []).length > 0; } } }
			]
		},
		{
			key: "conclusion",
			title: "Residual risk & conclusion",
			intro: "Rate the risk again assuming every agreed measure is implemented and operating. Where a measure is incomplete, uncertain or untested, do not assume it works.",
			questions: [
				{ id: "residualSeverity", type: "select", label: "Residual severity: how serious would the impact be with every agreed measure in place?", options: SEVERITY_SCALE },
				{ id: "residualLikelihood", type: "select", label: "Residual likelihood: how likely is it with every agreed measure in place?", options: LIKELIHOOD_SCALE },
				{ id: "residualRemaining", type: "textarea", label: "What risk remains, why can it not reasonably be reduced further, and does it fall harder on particular individuals or groups?" },
				{ id: "residualMonitoring", type: "textarea", label: "How will the continued effectiveness of the measures be monitored?" },
				{ id: "residualAcceptable", type: "yesno", label: "After these controls, is the residual risk to individuals acceptable?",
					note: { label: function (v) { return v === "Yes" ? "Briefly justify why the residual risk is acceptable" : "What remains unmitigated, and what would be needed to reduce it?"; }, visibleIf: function (v) { return !!v; } } },
				{ id: "dpoConsulted", type: "yesno", label: "Has the DPO or privacy team been consulted on this DPIA? (Art. 35(2))" },
				{ id: "reviewDate", type: "date", label: "When will this DPIA be reviewed?" }
			]
		}
	];

	var RISK_LEVELS = ["Low", "Medium", "High", "Very High"];

	/* Explicit severity x likelihood mapping rather than a product. A product
	 * under-weights severity: it would rate "maximum severity, limited
	 * likelihood" (4x2) below "significant/significant" (3x3), even though an
	 * irreversible impact on individuals is the more serious case. Rows are
	 * severity (negligible -> maximum), columns likelihood (negligible ->
	 * maximum), so nothing at maximum severity ever falls below High. */
	var RISK_MATRIX = [
		["Low",    "Low",    "Low",       "Medium"],
		["Low",    "Medium", "Medium",    "High"],
		["Medium", "High",   "High",      "Very High"],
		["High",   "High",   "Very High", "Very High"]
	];
	function riskLevelFor(sevIdx, likIdx) {
		if (sevIdx < 0 || likIdx < 0) return null;
		return RISK_MATRIX[sevIdx][likIdx];
	}

	function dpiaResult(a) {
		var events = [
			{ key: "access", short: "A", name: "Illegitimate access" },
			{ key: "modif", short: "M", name: "Unwanted modification" },
			{ key: "disap", short: "D", name: "Data disappearance" }
		].map(function (ev) {
			var sevIdx = SEVERITY_SCALE.indexOf(a[ev.key + "Severity"]);
			var likIdx = LIKELIHOOD_SCALE.indexOf(a[ev.key + "Likelihood"]);
			return {
				key: ev.key, short: ev.short, name: ev.name,
				sevIdx: sevIdx, likIdx: likIdx,
				level: riskLevelFor(sevIdx, likIdx),
				sources: a[ev.key + "Sources"] || [],
				threats: a[ev.key + "Threats"] || []
			};
		});

		var scored = events.filter(function (e) { return e.level !== null; });
		var highest = "Low", highestIdx = -1;
		scored.forEach(function (e) {
			var i = RISK_LEVELS.indexOf(e.level);
			if (i > highestIdx) { highestIdx = i; highest = e.level; }
		});
		if (!scored.length) highest = null;

		// Overall rights-and-freedoms rating, before and after mitigation.
		// Plotted on the same matrix as the feared events.
		function overall(prefix, short, name) {
			var sevIdx = SEVERITY_SCALE.indexOf(a[prefix + "Severity"]);
			var likIdx = LIKELIHOOD_SCALE.indexOf(a[prefix + "Likelihood"]);
			return { key: prefix, short: short, name: name, sevIdx: sevIdx, likIdx: likIdx, level: riskLevelFor(sevIdx, likIdx) };
		}
		var inherent = overall("inherent", "I", "Inherent risk to individuals");
		var residual = overall("residual", "R", "Residual risk to individuals");

		// The residual rating drives the conclusion where it has been given.
		// Without it, the worst feared event stands in.
		var residualLevel = residual.level || highest;

		var triggers = a.dpiaTriggers || [];
		var dpiaStatus = triggers.length >= 2 ? "Required"
			: (triggers.length === 1 ? "Likely required" : "Not indicated by these criteria");

		// Art. 36: high residual risk the controller cannot mitigate means
		// the supervisory authority must be consulted before processing.
		var priorConsultation = (residualLevel === "Very High" || residualLevel === "High") && a.residualAcceptable === "No";

		var controls = a.controlsInPlace || [];
		var planned = a.controlsPlanned || [];
		return {
			events: events, scored: scored, highest: highest,
			inherent: inherent, residual: residual, residualLevel: residualLevel,
			triggers: triggers, dpiaStatus: dpiaStatus,
			priorConsultation: priorConsultation,
			controls: controls, planned: planned,
			factors: dpiaFactors(a, {
				events: events, scored: scored, highest: highest, triggers: triggers,
				inherent: inherent, residual: residual, residualLevel: residualLevel,
				dpiaStatus: dpiaStatus, priorConsultation: priorConsultation, controls: controls, planned: planned
			})
		};
	}

	function dpiaFactors(a, r) {
		var f = [];

		if (r.priorConsultation) {
			f.push({ title: "Prior consultation with the supervisory authority indicated", detail: "You have recorded " + r.residualLevel.toLowerCase() + " residual risk that the controls do not bring down to an acceptable level. Under GDPR Art. 36 the supervisory authority must be consulted before the processing starts. Do not go live on the strength of this assessment alone.", severity: "high" });
		} else if ((r.residualLevel === "Very High" || r.residualLevel === "High") && a.residualAcceptable === "Yes") {
			f.push({ title: "High residual risk recorded as acceptable", detail: "The residual risk sits at " + r.residualLevel.toLowerCase() + ", but you have judged the residual risk acceptable. Make sure the justification for that judgement is written down - it is exactly what a supervisory authority would ask to see.", severity: "high" });
		} else if (r.residualLevel === "Very High" || r.residualLevel === "High") {
			f.push({ title: "High residual risk, but no acceptance decision recorded", detail: "The residual risk sits at " + r.residualLevel.toLowerCase() + ", and the question of whether the residual risk is acceptable has not been answered yet. Record that decision explicitly - and the reasoning behind it - before treating this DPIA as complete.", severity: "high" });
		}

		if (r.dpiaStatus === "Required") {
			f.push({ title: "DPIA is required", detail: "The processing meets " + r.triggers.length + " of the Art. 35(3) criteria. Two or more normally means a DPIA is mandatory, so this assessment needs to be completed, signed off and kept.", severity: "medium" });
		} else if (r.dpiaStatus === "Likely required") {
			f.push({ title: "One trigger criterion met", detail: "A single criterion does not automatically make a DPIA mandatory, but many supervisory authorities expect one where the processing is otherwise sensitive or large. Record your reasoning either way.", severity: "medium" });
		} else {
			f.push({ title: "No trigger criteria selected", detail: "On these answers a DPIA is not mandatory. Check your authority's own published list of processing that always requires one, and keep this screening as the record of the decision.", severity: "low" });
		}

		var harms = a.harms || [];
		if (!harms.length) {
			f.push({ title: "No harms to individuals identified", detail: "Art. 35(7)(c) requires an assessment of the risks to individuals' rights and freedoms, not only to the security of the data. Record the foreseeable consequences, even where you judge them unlikely.", severity: "high" });
		}
		if (r.inherent.level === null) {
			f.push({ title: "Inherent risk not rated", detail: "Without a rating before mitigation there is nothing to show what the measures achieve. Rate severity and likelihood as if no safeguards were in place.", severity: "medium" });
		}
		if (r.residual.level === null) {
			f.push({ title: "Residual risk not rated", detail: "The conclusion falls back on the worst feared event, which only covers security. Rate the residual risk to individuals after all agreed measures.", severity: "medium" });
		}
		if (r.inherent.level && r.residual.level) {
			var ii = RISK_LEVELS.indexOf(r.inherent.level), ri = RISK_LEVELS.indexOf(r.residual.level);
			if (ri > ii) {
				f.push({ title: "Residual risk rated above inherent risk", detail: "Measures should not make the risk worse. Either one of the ratings is wrong, or a measure introduces a new risk that should be recorded as a harm in its own right.", severity: "medium" });
			} else if (ri < ii && r.planned.length) {
				f.push({ title: "Residual rating depends on measures not yet implemented", detail: r.planned.length + " planned measure(s) count towards a residual rating of " + r.residual.level.toLowerCase() + ". Until they are in place the effective risk is closer to " + r.inherent.level.toLowerCase() + ". Do not start processing on the strength of the residual rating alone.", severity: "high" });
			} else if (ri < ii && !r.controls.length) {
				f.push({ title: "Risk reduced with no measures recorded", detail: "The residual rating is lower than the inherent rating, but no implemented or planned measure is recorded to explain the difference.", severity: "medium" });
			}
		}
		if (r.planned.length && !a.controlsPlannedNote) {
			f.push({ title: "Planned measures without owners or dates", detail: "A planned measure with no owner and no date is an intention, not a mitigation. Record both.", severity: "medium" });
		}
		HARM_MEASURE_CHECKS.forEach(function (c) {
			if (harms.indexOf(c.harm) === -1) return;
			var covered = c.measures.some(function (m) { return r.controls.indexOf(m) !== -1 || r.planned.indexOf(m) !== -1; });
			if (!covered) f.push({ title: c.title, detail: c.detail, severity: "medium" });
		});
		if (a.viewsSought === "Not yet" || a.viewsSought === "Not sure") {
			f.push({ title: "Views of the individuals not sought", detail: "Art. 35(9) expects the controller to seek the views of the people affected, or their representatives, where appropriate. If it is not appropriate here, record why.", severity: a.viewsSought === "Not yet" ? "medium" : "low" });
		}
		if (r.triggers.length && !a.triggerContext) {
			f.push({ title: "The high-risk element is not described", detail: "Ticking the criteria says that a DPIA is needed, not why. Describe the specific feature of the processing that creates the risk, so the rest of the assessment can be read against it.", severity: "low" });
		}

		if (r.scored.length < 3) {
			f.push({ title: "Not all three feared events were scored", detail: "Illegitimate access, unwanted modification and data disappearance are assessed together because controls that address one often leave the others open. Score all three.", severity: "medium" });
		}

		r.scored.forEach(function (e) {
			if (e.level === "Very High" || e.level === "High") {
				f.push({ title: e.name + " is a " + e.level.toLowerCase() + " risk", detail: "Severity and likelihood combine to put this event in the " + e.level.toLowerCase() + " band. Reducing likelihood is usually the practical lever - additional controls against " + (e.threats.length ? e.threats.slice(0, 2).join(" and ").toLowerCase() : "the identified threats") + " would move it down the matrix.", severity: "high" });
			}
			if (!e.sources.length || !e.threats.length) {
				f.push({ title: "Risk sources or threats not identified for " + e.name.toLowerCase(), detail: "A severity and likelihood rating without named sources and threats is hard to defend, and hard to revisit later. Record what you actually had in mind.", severity: "medium" });
			}
		});

		if (!(a.legalBasis || []).length) {
			f.push({ title: "No lawful basis recorded", detail: "Every processing activity needs a lawful basis under Art. 6, identified before processing starts and reflected in the privacy notice.", severity: "high" });
		}
		if ((a.legalBasis || []).indexOf("Necessary for the legitimate interests of the organization or a third party") !== -1 &&
			r.controls.indexOf("Legitimate interest balancing test completed") === -1) {
			f.push({ title: "Legitimate interests relied on without a balancing test", detail: "Where legitimate interests is the basis, a three-part balancing test (purpose, necessity, balance against individuals' rights) should be documented and kept with this DPIA.", severity: "medium" });
		}
		if (a.specialCategory === "Yes" && (!a.art9Condition || a.art9Condition.indexOf("Not applicable") === 0)) {
			f.push({ title: "Special category data without an Art. 9 condition", detail: "Special category data needs a condition under Art. 9 in addition to the Art. 6 basis. Identify it explicitly.", severity: "high" });
		}
		if (a.retentionDefined !== "Yes") {
			f.push({ title: "Retention not fully defined", detail: "Set a specific period per purpose and make sure deletion is actually enforced in the system, not just stated in policy.", severity: "medium" });
		}
		if (a.noticeInPlace === "No") {
			f.push({ title: "No privacy notice covering this processing", detail: "Individuals must be informed at or before collection. This is usually the quickest compliance gap to close, and its absence is very visible to regulators.", severity: "high" });
		}
		["rightsAccess", "rightsErasure", "rightsObject"].forEach(function (id) {
			if (a[id] === "No") {
				var names = { rightsAccess: "Access and portability", rightsErasure: "Rectification and erasure", rightsObject: "Restriction and objection" };
				f.push({ title: names[id] + " requests cannot be fulfilled", detail: "If the system cannot support this right, that is a design gap to fix before go-live, not a process gap to work around.", severity: "high" });
			}
		});
		if (a.transfersOutside === "Yes" && (a.transferMechanism || []).indexOf("None identified yet") !== -1) {
			f.push({ title: "Transfer outside the home region with no mechanism identified", detail: "A transfer needs a valid mechanism (adequacy, SCCs, BCRs or a derogation) in place before it starts.", severity: "high" });
		}
		if (tiaNeeded(a.transfersOutside, a.transferMechanism) && a.tiaDone === "No") {
			f.push({ title: "No transfer impact assessment", detail: "Where transfers rely on SCCs or BCRs, assess the destination country's laws and any supplementary measures needed, and record the outcome.", severity: "medium" });
		}
		if (a.processorsInvolved === "Yes" && r.controls.indexOf("Data processing agreement with the supplier") === -1 && r.planned.indexOf("Data processing agreement with the supplier") === -1) {
			f.push({ title: "Processor involved without a recorded data processing agreement", detail: "Art. 28 requires a written contract with every processor covering the mandated terms. Record it as a control here once it is in place.", severity: "high" });
		}
		if (r.controls.indexOf("Processing recorded in the RoPA") === -1) {
			f.push({ title: "Not recorded in the RoPA", detail: "Add the processing activity to your Record of Processing Activities so it is tracked, auditable and consistent with this DPIA.", severity: "medium" });
		}
		if (a.dpoConsulted === "No") {
			f.push({ title: "DPO not consulted", detail: "Art. 35(2) requires the controller to seek the DPO's advice when carrying out a DPIA, where a DPO is designated. Record the advice given.", severity: "medium" });
		}
		if (!a.reviewDate) {
			f.push({ title: "No review date set", detail: "A DPIA is a living document - set a review date, and revisit it whenever the processing, the risk or the controls change.", severity: "low" });
		}
		return f;
	}


	/* =================================================================
	 *  LEGITIMATE INTEREST TEST (LIA)
	 *
	 *  The three-part test: a purpose test (is there a legitimate
	 *  interest?), a necessity test (is the processing necessary for
	 *  it?), and a balancing test (do the individual's interests,
	 *  rights and freedoms override it?). Structure follows a standard
	 *  standalone LIA template; the weighing below is transparent
	 *  rather than a hidden score - both sides are shown.
	 * ================================================================= */

	var LIA_SAFEGUARDS = [
		"Data minimisation - only the fields actually needed",
		"Pseudonymisation or de-identification",
		"Aggregation for any secondary use",
		"Strict retention limits with enforced deletion",
		"Access restrictions and least privilege",
		"Technical and organisational security measures",
		"A clear, specific privacy notice covering this purpose",
		"An easy opt-out or objection mechanism",
		"Human review of any automated outcome",
		"Contractual controls on third parties",
		"Training for the staff involved",
		"A DPIA covering this processing"
	];

	var LIA_STEPS = [
		{
			key: "purpose",
			title: "Part 1 - the purpose test",
			intro: "First, identify the interest. A legitimate interest can be your own or a third party's, and it must be real and specific rather than vague.",
			questions: [
				{ id: "name", type: "text", label: "Which processing activity is this assessment for?" },
				{ id: "purpose", type: "textarea", label: "What is the purpose of the processing, and whose interest does it serve?" },
				{ id: "legitimateByLaw", type: "select", label: "Does the GDPR, the ePrivacy rules or national law specifically recognise this kind of processing as a legitimate activity (subject to a balancing test)?", options: ["Yes", "No", "Not sure"],
					note: { label: "Which provision or recital, or why you consider the interest legitimate", visibleIf: function (v) { return !!v; } } }
			]
		},
		{
			key: "necessity",
			title: "Part 2 - the necessity test",
			intro: "Necessary does not mean convenient. If the objective can reasonably be achieved another way, or with less data, legitimate interests will not hold.",
			questions: [
				{ id: "necessaryOrg", type: "yesno", label: "Is the processing necessary to meet one or more specific objectives of your organization?",
					note: { label: "Explain why it matters to the organization", visibleIf: function (v) { return v === "Yes"; } } },
				{ id: "necessaryThirdParty", type: "yesno", label: "Is the processing necessary to meet a specific objective of a third party?",
					note: { label: "Name the third party and explain why it matters to them", visibleIf: function (v) { return v === "Yes"; } } },
				{ id: "alternativeExists", type: "select", label: "Is there another reasonable way of achieving the same objective - with less data, or without personal data at all?", options: ["No", "Yes", "Not sure"],
					note: { label: function (v) { return v === "Yes" ? "Describe the alternative and why it was not chosen" : "What alternatives were considered and ruled out?"; }, visibleIf: function (v) { return !!v; } } }
			]
		},
		{
			key: "expectations",
			title: "Part 3a - what the individual would expect",
			intro: "The balancing test starts from the individual's reasonable expectations, not the organization's intentions.",
			questions: [
				{ id: "expectation", type: "select", label: "Would the individual expect this processing to take place?", options: ["Yes", "No", "Not sure"] },
				{ id: "purposeExpectation", type: "select", label: "Would they expect their data to be used specifically for this purpose?", options: ["Yes", "No", "Not sure"] },
				{ id: "intrusive", type: "select", label: "Could the processing be seen as intrusive or inappropriate - by the individual, or given the nature of the relationship?", options: ["No", "Yes", "Not sure"],
					note: { label: "Explain what could be perceived as intrusive", visibleIf: function (v) { return v === "Yes" || v === "Not sure"; } } },
				{ id: "distress", type: "select", label: "Is the processing likely to cause unwarranted harm or distress to the individual?", options: ["No", "Yes", "Not sure"],
					note: { label: "Describe the harm or distress and who it would affect", visibleIf: function (v) { return v === "Yes" || v === "Not sure"; } } }
			]
		},
		{
			key: "relationship",
			title: "Part 3b - the relationship",
			questions: [
				{ id: "connection", type: "select", label: "What is the individual's connection to the organization?", options: ["Customer", "Consumer", "Employee", "Job candidate", "Supplier or contractor", "No existing relationship", "Other"],
					note: { label: "Describe the connection", visibleIf: function (v) { return v === "Other"; } } },
				{ id: "relationshipType", type: "select", label: "Is there a two-way relationship, and how close is it?", options: ["Ongoing", "Periodic", "One-off", "None"] },
				{ id: "collection", type: "select", label: "Was the data obtained directly from the individual, or indirectly?", options: ["Directly", "Indirectly", "Both"] },
				{ id: "imbalance", type: "select", label: "Is there an imbalance of power between the organization and the individual?", options: ["No", "Yes", "Not sure"],
					note: { label: "Explain the imbalance", visibleIf: function (v) { return v === "Yes"; } } }
			]
		},
		{
			key: "interests",
			title: "Part 3c - the interests at stake",
			questions: [
				{ id: "controllerPrejudice", type: "select", label: "Would the organization be prejudiced if the processing did not happen?", options: ["Yes", "No", "Not sure"],
					note: { label: "What would the impact be?", visibleIf: function (v) { return v === "Yes"; } } },
				{ id: "thirdPartyPrejudice", type: "select", label: "Would a third party be prejudiced if the processing did not happen?", options: ["Yes", "No", "Not applicable"],
					note: { label: "Which third party, and what impact?", visibleIf: function (v) { return v === "Yes"; } } },
				{ id: "subjectInterest", type: "select", label: "Is the processing in the individual's own interest - does it add value to something they use?", options: ["Yes", "Partly", "No"],
					note: { label: "Explain the benefit to the individual", visibleIf: function (v) { return v === "Yes" || v === "Partly"; } } },
				{ id: "alignedInterests", type: "select", label: "Are the individual's interests aligned with the interest being relied on?", options: ["Yes", "Partly", "No"] }
			]
		},
		{
			key: "data-rights",
			title: "Part 3d - the data and the individual's rights",
			questions: [
				{ id: "dataNature", type: "textarea", label: "What is the nature of the data being processed?" },
				{ id: "specialCategories", type: "yesno", label: "Does the data include special category or criminal offence data?" },
				{ id: "rightsLimitation", type: "select", label: "Would the processing limit or undermine the individual's rights?", options: ["No", "Yes", "Not sure"],
					note: { label: "Which rights, and how", visibleIf: function (v) { return v === "Yes" || v === "Not sure"; } } },
				{ id: "notice", type: "select", label: "Is a privacy notice provided that is clear and up front about this purpose?", options: ["Yes", "Partly", "No"],
					note: { label: function (v) { return v === "Yes" ? "Where is it provided, and when do they see it?" : "What is missing, and what is the plan?"; }, visibleIf: function (v) { return !!v; } } },
				{ id: "objection", type: "select", label: "Can the individual control the processing or object to it easily?", options: ["Yes", "Partly", "No"],
					note: { label: "How can they object, or why can they not?", visibleIf: function (v) { return !!v; } } },
				{ id: "mitigation", type: "select", label: "Could the scope of the processing be reduced to lower the privacy impact?", options: ["Yes", "No", "Already minimised"],
					note: { label: "What could be reduced, and will it be?", visibleIf: function (v) { return v === "Yes"; } } }
			]
		},
		{
			key: "safeguards",
			title: "Part 4 - safeguards and compensating controls",
			intro: "Safeguards are what can tip a finely balanced assessment. They only count if they are actually in place, or committed to with a date.",
			questions: [
				{ id: "safeguards", type: "multiselect", label: "Which safeguards or compensating controls are in place?", options: LIA_SAFEGUARDS,
					note: { label: "Any other safeguard, and anything still to be implemented (with a target date)", visibleIf: function () { return true; } } }
			]
		},
		{
			key: "outcome",
			title: "Part 5 - your conclusion",
			intro: "The tool weighs your answers below, but the recorded decision is yours. Write the reasoning in your own words - this is the part a regulator would read.",
			questions: [
				{ id: "outcomeNote", type: "textarea", label: "Can you rely on legitimate interests for this processing? Set out why, drawing on the answers above." },
				{ id: "reviewDate", type: "date", label: "When will this assessment be reviewed?" }
			]
		}
	];

	function liaResult(a) {
		var forF = [], againstF = [], blockers = [];

		// --- Purpose test ---
		var purposeOk = !!a.purpose;
		if (!purposeOk) blockers.push({ title: "No purpose recorded", detail: "The purpose test starts with a specific, articulated interest. A vague or unstated purpose cannot support legitimate interests.", severity: "high" });
		if (a.legitimateByLaw === "Yes") forF.push({ title: "Recognised in law as a legitimate activity", detail: "The processing is of a kind the legislation itself acknowledges, which strengthens the purpose test - though it does not remove the need to balance." });

		// --- Necessity test ---
		var necessary = a.necessaryOrg === "Yes" || a.necessaryThirdParty === "Yes";
		if (!necessary) {
			blockers.push({ title: "Necessity test not met", detail: "Neither an organizational nor a third-party objective was identified as making this processing necessary. Without that, legitimate interests is not available regardless of how the balancing test comes out.", severity: "high" });
		} else {
			forF.push({ title: "A specific objective makes the processing necessary", detail: a.necessaryOrg === "Yes" ? "An organizational objective was identified." : "A third-party objective was identified." });
		}
		if (a.alternativeExists === "Yes") {
			blockers.push({ title: "A less intrusive alternative exists", detail: "If the objective can reasonably be achieved another way, or with less personal data, the processing is not \"necessary\" in the sense the law requires. Either take the alternative, or record why it is not reasonably available.", severity: "high" });
		} else if (a.alternativeExists === "Not sure") {
			againstF.push({ title: "Alternatives not fully explored", detail: "Necessity is judged against what could reasonably have been done instead. Document the alternatives you considered and why they were ruled out.", weight: 2 });
		} else if (a.alternativeExists === "No") {
			forF.push({ title: "No reasonable alternative identified", detail: "You have recorded that the objective cannot reasonably be met another way." });
		}

		// --- Special category data is a hard stop for this basis alone ---
		if (a.specialCategories === "Yes") {
			blockers.push({ title: "Special category or criminal offence data", detail: "Legitimate interests is an Art. 6 basis only. Special category data additionally needs an Art. 9 condition, and criminal offence data needs an Art. 10 basis - neither of which legitimate interests can supply. Identify the separate condition, or do not process this data on this basis.", severity: "high" });
		}

		function against(cond, title, detail, weight) { if (cond) againstF.push({ title: title, detail: detail, weight: weight }); }
		function favour(cond, title, detail) { if (cond) forF.push({ title: title, detail: detail }); }

		// --- Expectations ---
		against(a.expectation === "No", "The individual would not expect this", "Reasonable expectations carry a lot of weight in the balance. Processing people would not anticipate needs strong justification and, usually, prominent transparency.", 3);
		against(a.expectation === "Not sure", "Unclear whether the individual would expect this", "If you cannot say confidently that they would expect it, assume they would not and design accordingly.", 2);
		favour(a.expectation === "Yes", "Within the individual's reasonable expectations", "The processing is the kind of thing they would anticipate given the relationship.");
		against(a.purposeExpectation === "No", "They would not expect this specific purpose", "Expecting the relationship is not the same as expecting this use of their data.", 2);
		against(a.intrusive === "Yes", "Could be perceived as intrusive", "Perceived intrusiveness weighs directly against the organization in the balance, whatever the intent behind it.", 3);
		against(a.intrusive === "Not sure", "Possible perception of intrusiveness", "Test this with a sample of the people affected rather than assuming.", 1);
		against(a.distress === "Yes", "Likely to cause harm or distress", "This is close to decisive. Unwarranted harm or distress will normally mean the individual's interests override the legitimate interest.", 4);
		against(a.distress === "Not sure", "Potential for harm or distress not ruled out", "Work out what the worst realistic outcome for an individual is before relying on this basis.", 2);

		// --- Relationship ---
		against(a.relationshipType === "None", "No existing relationship", "Legitimate interests is hardest to sustain where there is no relationship at all - the individual has no context in which to expect the processing.", 3);
		against(a.relationshipType === "One-off", "Only a one-off relationship", "A single past interaction supports a much narrower range of processing than an ongoing one.", 2);
		favour(a.relationshipType === "Ongoing", "Ongoing relationship", "An active, continuing relationship broadens what an individual would reasonably expect.");
		against(a.collection === "Indirectly", "Data obtained indirectly", "Where data did not come from the individual, they may not know you hold it. Art. 14 information duties apply, and the balance is harder to satisfy.", 2);
		favour(a.collection === "Directly", "Data collected directly from the individual", "They were present at collection, which supports both transparency and expectation.");
		against(a.imbalance === "Yes", "Imbalance of power", "Where the individual is not free to walk away, their apparent acceptance carries less weight, and more is expected of the organization.", 2);
		against(a.connection === "Employee" || a.connection === "Job candidate", "Employment context", "Employees and candidates are in a dependent position. Regulators scrutinise legitimate interests here closely, and consent is generally not a valid alternative.", 2);

		// --- Interests ---
		favour(a.controllerPrejudice === "Yes", "Real prejudice if the processing does not happen", "A concrete detriment to the organization strengthens the weight on its side of the balance.");
		favour(a.thirdPartyPrejudice === "Yes", "Third party would be prejudiced", "A third-party interest is a legitimate interest in its own right under Art. 6(1)(f).");
		against(a.controllerPrejudice === "No" && a.thirdPartyPrejudice !== "Yes", "Little prejudice if the processing does not happen", "If nothing much is lost by not processing, there is little to weigh against the individual's interests.", 3);
		favour(a.subjectInterest === "Yes", "The processing benefits the individual", "A direct benefit to the person whose data it is weighs meaningfully in favour.");
		against(a.subjectInterest === "No", "No benefit to the individual", "Processing that serves only the organization has to clear a higher bar on every other factor.", 2);
		favour(a.alignedInterests === "Yes", "Interests are aligned", "Where both sides want the same outcome, the balance is much easier to satisfy.");
		against(a.alignedInterests === "No", "Interests are not aligned", "Directly opposed interests are the classic case where the individual's rights override.", 2);

		// --- Rights and controls ---
		against(a.rightsLimitation === "Yes", "The processing limits or undermines individual rights", "Anything that erodes the rights the law grants weighs heavily against relying on this basis.", 4);
		against(a.rightsLimitation === "Not sure", "Effect on individual rights unclear", "Work through each right - access, erasure, objection, portability - and confirm the processing does not obstruct it.", 2);
		against(a.notice === "No", "No privacy notice covering this purpose", "Transparency is not optional for legitimate interests. Individuals must be told what you are doing, the interest relied on, and their right to object.", 4);
		against(a.notice === "Partly", "Privacy notice does not fully cover this purpose", "The notice must name the legitimate interest being relied on and the right to object, specifically enough that the individual can act on it.", 2);
		favour(a.notice === "Yes", "Clear, up-front privacy notice", "Transparency about the interest relied on is a precondition for this basis, and you have it.");
		against(a.objection === "No", "The individual cannot easily object", "The right to object under Art. 21 is central to legitimate interests. If objecting is impractical, the basis is very hard to defend.", 4);
		against(a.objection === "Partly", "Objecting is possible but not easy", "Make the route to object as easy as the route into the processing.", 2);
		favour(a.objection === "Yes", "Easy to object or opt out", "A working, easy objection route is one of the strongest points in favour.");
		against(a.mitigation === "Yes", "Scope could be reduced but has not been", "If the impact can be lowered and you have not lowered it, you are not processing the minimum necessary - which undermines both necessity and the balance.", 3);
		favour(a.mitigation === "Already minimised", "Scope already minimised", "The processing has been pared back to what is needed.");

		var safeguards = a.safeguards || [];
		if (safeguards.length >= 3) {
			forF.push({ title: safeguards.length + " safeguards in place", detail: "Compensating controls are what shift a finely balanced case. Keep them documented and verifiable - a safeguard you cannot evidence does not count." });
		} else if (safeguards.length) {
			againstF.push({ title: "Few safeguards recorded", detail: "Only " + safeguards.length + " control(s) recorded. Safeguards are the main lever you have for tipping the balance in your favour.", weight: 1 });
		} else {
			againstF.push({ title: "No safeguards recorded", detail: "Without compensating controls there is nothing to offset the impact on the individual.", weight: 3 });
		}

		// --- Weigh it up ---
		var againstWeight = againstF.reduce(function (t, f) { return t + (f.weight || 1); }, 0);
		var forWeight = forF.length * 2;

		var verdict, verdictKey, verdictDetail;
		if (blockers.length) {
			verdict = "Cannot rely on legitimate interests";
			verdictKey = "veryhigh";
			verdictDetail = "One or more issues below are not a matter of balance - they remove this basis entirely until resolved.";
		} else if (againstWeight >= 12) {
			verdict = "Unlikely to be available";
			verdictKey = "high";
			verdictDetail = "The factors weighing against outweigh those in favour by a clear margin. Either address the points below, or use a different lawful basis.";
		} else if (againstWeight >= 6 || againstWeight >= forWeight) {
			verdict = "Finely balanced";
			verdictKey = "medium";
			verdictDetail = "This could go either way. It is defensible only if you address the points against and record the reasoning - this is exactly the case a regulator would want to see written down.";
		} else {
			verdict = "Legitimate interests can likely be relied on";
			verdictKey = "low";
			verdictDetail = "The balance favours the processing on these answers. Keep the assessment, review it if anything changes, and make sure the notice and objection route stay in place.";
		}

		return {
			verdict: verdict, verdictKey: verdictKey, verdictDetail: verdictDetail,
			forF: forF, againstF: againstF, blockers: blockers,
			forWeight: forWeight, againstWeight: againstWeight,
			necessary: necessary && a.alternativeExists !== "Yes",
			purposeOk: purposeOk
		};
	}

	/* =================================================================
	 *  THIRD-PARTY SECURITY ASSESSMENT (TPSA)
	 *
	 *  Structure follows a standard vendor/third-party security due-
	 *  diligence questionnaire: intake (what the engagement involves,
	 *  what data it touches), then roughly twenty security domains
	 *  covering governance, people, assets, development, access,
	 *  operations, networks, cryptography, incident response, physical
	 *  security, continuity and compliance monitoring - the same domains
	 *  a SIG-style or ISO/IEC 27001-aligned vendor questionnaire covers -
	 *  plus an AI/ML supplement (OWASP-style model-attack resistance and
	 *  data-handling assurance) for engagements that involve an AI system.
	 *
	 *  Each control is answered on a four-point scale (Fully / Partially
	 *  / Not in place / Not applicable). Scoring combines two independent
	 *  reads, in the same spirit as a standard TPRM program:
	 *    - Inherent risk: what is at stake, from the intake answers alone
	 *      (data sensitivity, connectivity, exposure, scale, AI use) -
	 *      independent of how well the third party is actually controlled.
	 *    - Control maturity: a weighted average of the domain scores,
	 *      from the actual control answers.
	 *  The two are combined into a residual risk band via an explicit
	 *  lookup table (not a raw product) - the same approach, and for the
	 *  same reason, as the DPIA's severity x likelihood matrix: a raw
	 *  multiplication lets strong controls fully cancel out a critical
	 *  amount at stake, which understates risk at the extremes.
	 * ================================================================= */

	var COMPLIANCE_OPTIONS = ["Fully in place", "Partially in place", "Not in place", "Not applicable"];
	var COMPLIANCE_SCORE = { "Fully in place": 1, "Partially in place": 0.5, "Not in place": 0 };

	// One reusable question shape for every control: a four-point compliance
	// select, with a note that opens up only when there is a gap to explain.
	function controlQ(id, label) {
		return {
			id: id, type: "select", label: label, options: COMPLIANCE_OPTIONS,
			note: { label: "Describe the compensating controls in place, or the plan and timeline to close this gap", visibleIf: function (v) { return v === "Partially in place" || v === "Not in place"; } }
		};
	}

	// Domains that always apply. "weight" nudges a handful of domains that
	// third-party risk programs commonly treat as higher priority - identity
	// & access, incident response, cryptography, supply chain. Adjust the
	// weights in your own record if your program weights differently.
	var TPSA_DOMAINS = [
		{ key: "governance", title: "Governance & risk management", weight: 1, controls: [
			["govOversight", "There is a role with information-security oversight that sets direction for the organization's security program."],
			["riskProgramFormal", "There is a formal, documented and implemented information-risk management program."],
			["riskProgramOwner", "The risk management program has a dedicated owner responsible for maintaining and reviewing it."],
			["secPolicyApproved", "There is an information security policy, approved by management and reviewed periodically."],
			["secRolesDefined", "Information security roles and responsibilities are defined and documented."]
		] },
		{ key: "people", title: "People & personnel security", weight: 1, controls: [
			["peopleScreening", "Job applicants are screened, including prior-employment and reference checks."],
			["peopleNda", "Staff are required to sign a non-disclosure agreement and an acceptable-use policy."],
			["peopleTraining", "Staff receive regular security-awareness training."],
			["peopleOffboarding", "Access rights are automatically removed, or promptly adjusted, when someone's employment or role changes."]
		] },
		{ key: "assets", title: "Information asset management", weight: 1, controls: [
			["assetInventory", "There is a formal asset-management program with an inventory of critical assets, including any assets accessible to third parties."],
			["assetOwnership", "Ownership of information assets is formally assigned."],
			["assetClassification", "There is a formal information-classification policy."],
			["assetMediaHandling", "The asset-management program covers the handling, disposal, destruction and reuse of media."]
		] },
		{ key: "devices", title: "Devices, mobile & remote access", weight: 1, controls: [
			["mobileEncryption", "Sensitive data is encrypted when copied to removable media."],
			["remoteAccessMfa", "Remote access to systems, applications or network devices requires multi-factor authentication and encryption."],
			["deviceInventory", "Physical devices and systems are inventoried."],
			["mediaTransport", "There are processes to ensure the secure physical transport of removable media."]
		] },
		{ key: "sdlc", title: "Secure development lifecycle", weight: 1, controls: [
			["sdlcMethodology", "There is a maintained, up-to-date development methodology covering techniques, delivery methods, architectures and security standards."],
			["sdlcQA", "Quality assurance in the development lifecycle covers: assessing development risks; confirming security requirements are defined; confirming the agreed security controls were built; and verifying they are effectively met."],
			["sdlcVersionControl", "There is a clearly defined process for version control over development software."],
			["sdlcSecureEnv", "There is a secure development environment that accounts for data sensitivity, applicable requirements, existing controls, environment segregation, access control, change monitoring, offsite backups and data movement in and out."],
			["sdlcCodingTraining", "Software developers receive periodic secure-coding training."]
		] },
		{ key: "release", title: "Release, testing & code security", weight: 1, controls: [
			["releasePostImplementation", "Post-implementation reviews, including information security, are conducted for all new systems."],
			["releaseFinalSecurityAssessment", "There is a final security assessment on applications before they go live."],
			["releaseTestResultsShared", "Customers are provided with the results of that final security assessment on request."],
			["releaseOutdatedReview", "There are periodic reviews for outdated protocols and libraries."],
			["releaseNoLiveDataInTest", "Controls are in place to ensure confidential or live data is never used in testing."],
			["releaseSourceSanitized", "Source code and data in development environments have unnecessary sensitive information removed (credentials, developer comments, organizational detail)."]
		] },
		{ key: "appmgmt", title: "Application & environment segregation", weight: 1, controls: [
			["appDevProdSegregation", "Developers do not have access to production systems and data."],
			["appEnvSeparation", "Test, development and production systems are hosted in separate environments."],
			["appTenantSegregation", "Systems used to store or process your data are separated from systems processing other customers' data."],
			["appWebEncryption", "Web-server communications are encrypted, with non-repudiation ensured via digital certificates."]
		] },
		{ key: "iam", title: "Identity & access management", weight: 1.25, controls: [
			["iamAccessPolicy", "There is a formal access-control policy: role-based access, a unique ID per individual, no shared or generic IDs, and need-to-know / least-privilege principles."],
			["iamPasswordPolicy", "There is a formal password policy: no sharing, forced change at first login, periodic changes, complexity, and secure storage."],
			["iamPasswordComplexity", "Good password practice is enforced in the solution itself (a minimum length, mixed case, digits and special characters)."],
			["iamLockout", "Accounts are locked or disabled after a defined number of failed login attempts (a common baseline is 5)."],
			["iamPasswordExpiry", "Passwords expire after a defined period (a common baseline is 90-120 days)."],
			["iamSso", "Single sign-on (SSO) is supported, so access can be centrally managed and revoked."]
		] },
		{ key: "accessreview", title: "Access review & session controls", weight: 1.25, controls: [
			["accessAnnualReview", "Access rights to systems, applications and network devices are reviewed at least annually."],
			["firewallAnnualReview", "Firewall rules are reviewed at least annually."],
			["sessionTimeout", "Workstations lock automatically after a period of inactivity."],
			["privilegedAccessControl", "Privileged users and administrative tools are subject to specific controls."],
			["breakGlassAccounts", "Any emergency 'break-glass' accounts that exist are tightly controlled and accounted for."],
			["loggingStandard", "There is a documented standard for security-event logging: generation, storage, protection, retention, and the attributes captured (date, time, user ID, filename, IP address)."],
			["logRetention", "Security-event logs are retained for a defined minimum period (a common baseline is 90 days)."]
		] },
		{ key: "sysmgmt", title: "Change, configuration & patch management", weight: 1, controls: [
			["changeManagement", "There is a formal change-management process that tracks relevant changes."],
			["configStandardization", "Devices are built to a standard configuration and periodically reviewed for deviation."],
			["endpointSecuritySoftware", "Servers and endpoints run security software that users cannot disable."],
			["edrSolution", "An endpoint detection and response (EDR) solution investigates suspicious activity on hosts and endpoints."],
			["serverPatching", "Servers, workstations, applications and network devices are patched on a regular basis."],
			["emergencyPatching", "There is an emergency-patch process for rapid response to critical vulnerabilities."],
			["vulnAssessmentPolicy", "There is a formal vulnerability-assessment policy: regular assessments, severity classification, and required remediation of high-risk findings."]
		] },
		{ key: "resilience", title: "Backup & monitoring", weight: 1, controls: [
			["backupsRegular", "Systems holding sensitive data are backed up on a regular basis."],
			["backupRestoreTesting", "Restoration of backups is tested regularly."],
			["idsIpsMonitoring", "External network connections are monitored by an IPS/IDS."],
			["physicalMaintenance", "Physical equipment is subject to a regular maintenance process."]
		] },
		{ key: "network", title: "Networks & communications", weight: 1, controls: [
			["emailSecurity", "Email systems are protected by technical security controls."],
			["insecureProtocolsDisabled", "Insecure protocols (Telnet, FTP, unencrypted instant messaging) are disabled at the network boundary."],
			["transmissionEncryption", "Sensitive data is encrypted, in transit and on physical media, before it leaves the environment."],
			["antiDdos", "Anti-DDoS mechanisms are in place at infrastructure and application level."],
			["internetMonitoring", "Internet access is monitored, and access to known-harmful sites is blocked."],
			["phishingDefense", "Phishing defenses (email filtering, simulation or training, or similar) are in place."]
		] },
		{ key: "supplychain", title: "Supply chain & sub-processors", weight: 1.25, extra: [
			{ id: "subcontractorsUsed", type: "yesno", label: "Are subcontractors or sub-processors used to perform the service?",
				note: { label: "Name their role (not their identity, if that's easier) and how their access is controlled", visibleIf: function (v) { return v === "Yes"; } } }
		], controls: [
			["thirdPartyHostingContracts", "Where the solution is hosted by another third party, that hosting contract incorporates information-security requirements."],
			["supplierSecurityPolicy", "There are information-security policies governing supplier relationships and the risk of supplier access to assets."],
			["thirdPartyMonitoring", "The security of the organization's own suppliers is actively monitored."]
		] },
		{ key: "crypto", title: "Cryptography & key management", weight: 1.25, controls: [
			["tlsInTransit", "Connections between servers and back-office systems are encrypted (e.g. TLS 1.2 or higher, or IPsec)."],
			["encryptionAtRest", "Data is encrypted at rest (e.g. AES-256 or equivalent)."],
			["passwordHashing", "Passwords are never stored in plaintext - only salted hashes are used to identify users."],
			["cryptoPolicy", "There is a defined policy on the use of cryptographic controls: what must be encrypted, mobile/removable media, the key-management approach, applicable standards, and roles."],
			["keyManagement", "There is a defined key-management procedure covering the full key lifecycle: generation, storage, archival, retrieval, distribution, removal and destruction."],
			["perCustomerKeys", "Unique encryption keys can be issued on a per-customer basis."]
		] },
		{ key: "incident", title: "Threat & incident management", weight: 1.25, controls: [
			["incidentReportingObligation", "Employees are contractually obliged to report security incidents."],
			["incidentResponseProcess", "There is a formal incident-response process: an obligation to report, client notification in the event of a breach, and a response team with defined roles."],
			["emergencyResponseProcess", "There is an emergency-response process for a fast, effective reaction to serious attacks."],
			["authorityNotification", "Relevant authorities are notified where criminal or fraudulent activity is suspected."]
		] },
		{ key: "physical", title: "Physical security & business continuity", weight: 1, controls: [
			["physicalAccessControl", "Buildings housing critical facilities are protected against unauthorized access."],
			["environmentalProtection", "Critical facilities are protected against fire, flood and other environmental hazards."],
			["powerAcProtection", "Critical-facility equipment is protected from power failure and, where needed, climate-controlled."],
			["secureHostingLocation", "The solution, and your data within it, is hosted in a clearly defined, secure location."],
			["surveillanceSystems", "Critical facilities are protected by surveillance, alarm and intrusion-detection systems."],
			["continuityPlan", "A continuity plan is in place, based on a risk assessment, for the event of a disaster."],
			["bcmClauseSla", "There is a business-continuity clause or SLA covering the recovery plan, recovery time and recovery point objectives."],
			["bcTestingAnnual", "Business-continuity tests are performed annually, with results, lessons learned and action plans reported to customers."]
		] },
		{ key: "compliance", title: "Compliance, monitoring & improvement", weight: 1, controls: [
			["complianceProgram", "There is an established program covering legal, regulatory and contractual requirements (e.g. GDPR, PCI DSS) and relevant standards (e.g. ISO/IEC 27001)."],
			["complianceMonitoringDocs", "There are documented procedures for monitoring information-security compliance across the organization."],
			["breachReportingToCustomer", "Breaches of the security policy, or suspected weaknesses, are reported to you as the customer."],
			["riskTransferInsurance", "There is a process to transfer part of the risk in the event of an incident (e.g. cyber insurance)."],
			["networkDocumentation", "Networks are supported by documentation, including network configuration diagrams."]
		] }
	];

	// AI/ML supplement - only relevant, and only shown, when the intake says
	// this engagement involves an AI or machine-learning system. Split into
	// two steps so no single step runs too long: attack resistance (the
	// OWASP-style model-attack surface), then data handling & assurance.
	var TPSA_AI_DOMAINS = [
		{ key: "aiAttacks", title: "AI / ML - attack resistance", weight: 1.25, visibleIf: function (a) { return a.involvesAI === "Yes"; }, controls: [
			["aiPromptInjection", "For generative AI/ML applications that interact with users: prompt-injection attacks are mitigated (e.g. input validation and sanitisation before prompts reach the model)."],
			["aiModelInversion", "Model-inversion attacks are mitigated (e.g. privacy-preserving techniques, restricted model access, monitoring)."],
			["aiDataPoisoning", "Training or model data-poisoning attacks are mitigated (e.g. strict data validation and anomaly detection on training and deployment inputs)."],
			["aiModelTheft", "Model-theft is mitigated (e.g. limiting the specificity of model outputs, or encrypting model files)."],
			["aiModelIsolation", "The trained model is isolated from other customers' data and information."]
		] },
		{ key: "aiAssurance", title: "AI / ML - data handling & assurance", weight: 1.25, visibleIf: function (a) { return a.involvesAI === "Yes"; }, controls: [
			["aiDataHostingGdpr", "Data ingested by the AI model is hosted in a clearly defined, secure location, in line with GDPR (EU hosting where required)."],
			["aiRegularAudits", "The AI system's data handling, model security and deployment environment are audited regularly (e.g. penetration testing)."],
			["aiCertifications", "The AI solution holds relevant AI-specific certification (e.g. ISO/IEC 42001)."],
			["aiTestReports", "The AI solution has documented test reports evaluating its accuracy and performance."]
		] }
	];

	var TPSA_ALL_DOMAINS = TPSA_DOMAINS.concat(TPSA_AI_DOMAINS);

	function domainToStep(d) {
		var qs = (d.extra || []).concat(d.controls.map(function (c) { return controlQ(c[0], c[1]); }));
		return { key: "tpsa-" + d.key, title: d.title, visibleIf: d.visibleIf, questions: qs };
	}

	var TPSA_ENGAGEMENT_TYPES = [
		"Software / SaaS provider",
		"Data processor or outsourced service",
		"Cloud hosting or infrastructure provider",
		"Operational technology or industrial supplier",
		"Consulting or professional services",
		"Other"
	];
	var TPSA_DATA_TYPES = [
		"Personal data (names, contact details, and similar)",
		"Payment card or bank account data",
		"HR / employee data",
		"Other confidential or proprietary business data",
		"None of the above"
	];
	var TPSA_USER_COUNTS = ["Fewer than 10", "10 to 100", "100 to 1,000", "More than 1,000"];

	var TPSA_INTAKE_STEPS = [
		{
			key: "tpsa-engagement",
			title: "Engagement details",
			questions: [
				{ id: "name", type: "text", label: "Third-party or vendor name" },
				{ id: "servicesProvided", type: "textarea", label: "What services will this third party provide?" },
				{ id: "engagementType", type: "select", label: "What kind of engagement is this?", options: TPSA_ENGAGEMENT_TYPES,
					note: { label: "Describe the engagement", visibleIf: function (v) { return v === "Other"; } } },
				{ id: "manufacturingProcesses", type: "textarea", label: "Which operational or manufacturing processes does this involve?",
					visibleIf: function (a) { return a.engagementType === "Operational technology or industrial supplier"; } },
				{ id: "involvesAI", type: "yesno", label: "Does this engagement involve an AI or machine-learning system - a model the third party operates, trains, or exposes to your users?" },
				{ id: "connectsToInternalSystems", type: "yesno", label: "Will there be any connection to your organization's internal systems?",
					note: { label: "Describe the type of connection", visibleIf: function (v) { return v === "Yes"; } } },
				{ id: "addsNewDataFlow", type: "textarea", label: "If that connection adds a new data flow, describe it",
					visibleIf: function (a) { return a.connectsToInternalSystems === "Yes"; } }
			]
		},
		{
			key: "tpsa-data",
			title: "Data & access",
			questions: [
				{ id: "dataTypesAccessed", type: "multiselect", label: "Which categories of data will the third party access, store or process?", options: TPSA_DATA_TYPES,
					note: { label: "Specify the personal data types involved (name, address, email, etc.)", visibleIf: function (v) { return (v || []).indexOf("Personal data (names, contact details, and similar)") !== -1; } } },
				{ id: "transferMethod", type: "text", label: "How will data be transferred, and by what technology (API, SFTP, HTTPS, etc.)?" },
				{ id: "publicFacing", type: "yesno", label: "Will the service have a public-facing website or application?" },
				{ id: "numberOfUsers", type: "select", label: "How many of your people will have access to the service?", options: TPSA_USER_COUNTS },
				{ id: "internalReference", type: "text", label: "Is this engagement tracked under an internal onboarding, procurement or project reference? (optional)" },
				{ id: "thirdPartyContact", type: "text", label: "Third-party security or privacy contact (name and/or email, optional)" }
			]
		}
	];

	var TPSA_STEPS = TPSA_INTAKE_STEPS.concat(TPSA_ALL_DOMAINS.map(domainToStep));

	/* --- Scoring --- */

	var TPSA_INHERENT_USER_SCORE = { "Fewer than 10": 0, "10 to 100": 0.5, "100 to 1,000": 1, "More than 1,000": 1.5 };
	// Theoretical max: all 4 data types (1+1.5+1+0.5=4) + internal connection (1)
	// + public-facing (1) + largest user tier (1.5) + AI (1) + processor engagement (0.5) = 9.
	var TPSA_INHERENT_MAX = 9;

	function tpsaInherentRisk(a) {
		var score = 0;
		var drivers = [];
		var dt = a.dataTypesAccessed || [];
		if (dt.indexOf("Personal data (names, contact details, and similar)") !== -1) { score += 1; drivers.push("personal data"); }
		if (dt.indexOf("Payment card or bank account data") !== -1) { score += 1.5; drivers.push("payment or bank account data"); }
		if (dt.indexOf("HR / employee data") !== -1) { score += 1; drivers.push("HR data"); }
		if (dt.indexOf("Other confidential or proprietary business data") !== -1) { score += 0.5; drivers.push("other confidential data"); }
		if (a.connectsToInternalSystems === "Yes") { score += 1; drivers.push("connects to internal systems"); }
		if (a.publicFacing === "Yes") { score += 1; drivers.push("a public-facing service"); }
		if (TPSA_INHERENT_USER_SCORE[a.numberOfUsers] !== undefined) score += TPSA_INHERENT_USER_SCORE[a.numberOfUsers];
		if (a.involvesAI === "Yes") { score += 1; drivers.push("an AI/ML system"); }
		if (a.engagementType === "Data processor or outsourced service") { score += 0.5; }

		var tier, tierIdx;
		if (score < 2) { tier = "Low"; tierIdx = 0; }
		else if (score < 4) { tier = "Medium"; tierIdx = 1; }
		else if (score < 6) { tier = "High"; tierIdx = 2; }
		else { tier = "Critical"; tierIdx = 3; }
		return { score: score, max: TPSA_INHERENT_MAX, tier: tier, tierIdx: tierIdx, drivers: drivers };
	}

	function tpsaDomainScore(a, d) {
		var total = 0, count = 0;
		var gaps = [];
		d.controls.forEach(function (c) {
			var id = c[0], label = c[1];
			var v = a[id];
			if (!v || v === "Not applicable") return;
			count++;
			total += COMPLIANCE_SCORE[v];
			if (v !== "Fully in place") gaps.push({ domainTitle: d.title, weight: d.weight, id: id, label: label, status: v, note: a[id + "Note"] || "" });
		});
		return { score: count ? (total / count) : null, answered: count, total: d.controls.length, gaps: gaps };
	}

	var TPSA_MATURITY_TIERS = ["Poor", "Weak", "Adequate", "Strong"];
	function tpsaMaturityTier(m) {
		if (m === null) return { tier: "Not yet assessed", tierIdx: null };
		if (m >= 0.85) return { tier: "Strong", tierIdx: 3 };
		if (m >= 0.65) return { tier: "Adequate", tierIdx: 2 };
		if (m >= 0.4) return { tier: "Weak", tierIdx: 1 };
		return { tier: "Poor", tierIdx: 0 };
	}

	// Residual = inherent risk tempered by control maturity, via an explicit
	// lookup rather than a raw product - see the note at the top of this
	// section. Rows: inherent tier (Low..Critical). Columns: maturity tier
	// (Poor..Strong). Nothing at Critical inherent risk falls below Medium,
	// whatever the control maturity - the same floor the DPIA matrix applies.
	var TPSA_RESIDUAL_MATRIX = [
		["Medium", "Low", "Low", "Low"],
		["High", "Medium", "Medium", "Low"],
		["Critical", "High", "Medium", "Medium"],
		["Critical", "Critical", "High", "Medium"]
	];

	function tpsaResult(a) {
		var domainResults = [];
		var weightedSum = 0, weightedWeight = 0;
		var allGaps = [];
		var answeredControls = 0, totalControls = 0;
		var aiAnswered = 0;

		TPSA_ALL_DOMAINS.forEach(function (d) {
			if (d.visibleIf && !d.visibleIf(a)) return;
			var r = tpsaDomainScore(a, d);
			domainResults.push({ domain: d, result: r });
			if (r.score !== null) { weightedSum += r.score * d.weight; weightedWeight += d.weight; }
			answeredControls += r.answered;
			totalControls += r.total;
			if (d.key === "aiAttacks" || d.key === "aiAssurance") aiAnswered += r.answered;
			allGaps = allGaps.concat(r.gaps);
		});

		var maturityScore = weightedWeight ? (weightedSum / weightedWeight) : null;
		var maturity = tpsaMaturityTier(maturityScore);
		var inherent = tpsaInherentRisk(a);
		var residual = maturity.tierIdx === null ? inherent.tier : TPSA_RESIDUAL_MATRIX[inherent.tierIdx][maturity.tierIdx];
		var residualProvisional = maturity.tierIdx === null;

		return {
			inherent: inherent, maturity: maturity, maturityScore: maturityScore,
			residual: residual, residualProvisional: residualProvisional,
			domainResults: domainResults, allGaps: allGaps,
			answeredControls: answeredControls, totalControls: totalControls,
			aiAnswered: aiAnswered,
			factors: tpsaFactors(a, { inherent: inherent, maturity: maturity, residual: residual, residualProvisional: residualProvisional, allGaps: allGaps, answeredControls: answeredControls, totalControls: totalControls, aiAnswered: aiAnswered })
		};
	}

	function tpsaFactors(a, r) {
		var f = [];
		var actionText = {
			Low: "Standard onboarding. Re-assess on your normal cycle (many programs use every 2-3 years, or on material change to the engagement).",
			Medium: "Onboard with monitoring in place. Track every open gap to closure and re-assess annually.",
			High: "Require a remediation plan and timeline for open gaps before go-live, and increase the review cadence.",
			Critical: "Escalate for a risk-acceptance decision at the appropriate governance level before proceeding. Treat open gaps in the priority domains (identity & access, incident response, cryptography, supply chain) as blocking."
		};
		if (r.residualProvisional) {
			f.push({ title: "Residual risk is provisional - based on inherent risk only", detail: "None of the security-domain controls have been answered yet, so this can't yet be tempered by the third party's actual control maturity. On inherent risk alone: " + (actionText[r.inherent.tier] || ""), severity: r.inherent.tier === "Critical" || r.inherent.tier === "High" ? "high" : "medium" });
		} else if (actionText[r.residual]) {
			f.push({ title: "Residual risk: " + r.residual, detail: actionText[r.residual], severity: (r.residual === "Critical" || r.residual === "High") ? "high" : (r.residual === "Medium" ? "medium" : "low") });
		}

		if (!r.residualProvisional && r.answeredControls < r.totalControls) {
			f.push({ title: "Assessment is partially complete", detail: "You've answered " + r.answeredControls + " of " + r.totalControls + " applicable controls across the visible domains. Treat the residual rating as provisional until the rest are answered.", severity: "low" });
		}

		var priorityNotInPlace = r.allGaps.filter(function (g) { return g.status === "Not in place" && g.weight >= 1.25; });
		priorityNotInPlace.slice(0, 8).forEach(function (g) {
			f.push({ title: g.domainTitle + " - " + g.label, detail: "Marked not in place, in a domain this tool treats as higher priority (identity & access, incident response, cryptography, or supply chain). " + (g.note ? ("Noted: " + g.note) : "Ask for a remediation plan and timeline before relying on this control."), severity: "high" });
		});
		if (priorityNotInPlace.length > 8) {
			f.push({ title: (priorityNotInPlace.length - 8) + " more priority-domain gaps not shown here", detail: "See the full gap list below for every control marked partially or not in place.", severity: "medium" });
		}

		var priorityPartial = r.allGaps.filter(function (g) { return g.status === "Partially in place" && g.weight >= 1.25; });
		if (priorityPartial.length) {
			f.push({ title: priorityPartial.length + " priority-domain control" + (priorityPartial.length === 1 ? "" : "s") + " only partially in place", detail: "In identity & access, incident response, cryptography, or supply chain - not a full gap, but worth confirming the compensating control actually covers the risk. See the gap list below for each one.", severity: "medium" });
		}

		var otherGaps = r.allGaps.filter(function (g) { return g.weight < 1.25 && g.status !== "Fully in place"; });
		if (otherGaps.length) {
			f.push({ title: otherGaps.length + " additional control" + (otherGaps.length === 1 ? "" : "s") + " outside the priority domains " + (otherGaps.length === 1 ? "is" : "are") + " not fully in place", detail: "See the gap list below for the detail on each.", severity: "low" });
		}

		if (a.involvesAI === "Yes" && r.aiAnswered === 0) {
			f.push({ title: "AI/ML supplement not answered", detail: "This engagement was flagged as involving an AI or machine-learning system, but none of the AI-specific questions were answered. The general security domains don't cover model-attack resistance or AI-specific data handling - go back and complete them.", severity: "medium" });
		}
		return f;
	}

	/* =================================================================
	 *  ADDED 2026-10-02 (tool change log TC-01, TC-02, TC-03).
	 *  Three additive modules. They read the shared vocabularies above
	 *  but change none of them, and none of the six earlier modules
	 *  reads anything defined here.
	 * ================================================================= */

	var AIA_ART27_URL = "https://eur-lex.europa.eu/eli/reg/2024/1689/oj";
	var EDPB_REC_01_2020_URL = "https://www.edpb.europa.eu/our-work-tools/our-documents/recommendations/recommendations-012020-measures-supplement-transfer_en";
	var EDPB_STATEMENT_3_2026_URL = "https://www.edpb.europa.eu/documents/statement/statement-32026-on-use-of-other-model-clauses_en";
	var EC_SCC_QA_URL = "https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection/new-standard-contractual-clauses-questions-and-answers-overview_en";
	var NIST_AI_600_1_URL = "https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf";
	var OWASP_LLM_URL = "https://genai.owasp.org/llm-top-10/";
	var MITRE_ATLAS_URL = "https://atlas.mitre.org/";

	/* ---------------- TC-01: FUNDAMENTAL RIGHTS IMPACT ASSESSMENT ----------------
	 * EU AI Act Article 27. Steps follow the six elements of Art. 27(1)(a) to (f),
	 * preceded by an applicability screen (who has to do one) and followed by the
	 * DPIA link of Art. 27(4) and the notification of Art. 27(3). */

	var FRIA_ANNEX_III = [
		"1. Biometrics (remote identification, categorisation, emotion recognition)",
		"2. Critical infrastructure (safety components)",
		"3. Education and vocational training",
		"4. Employment, workers' management and access to self-employment",
		"5(a). Eligibility for public assistance benefits and services",
		"5(b). Creditworthiness or credit scoring of natural persons (not fraud detection)",
		"5(c). Risk assessment and pricing in life and health insurance",
		"5(d). Emergency call evaluation, dispatch and patient triage",
		"6. Law enforcement",
		"7. Migration, asylum and border control",
		"8. Administration of justice and democratic processes",
		"Not an Annex III high-risk system",
		"Not sure"
	];

	var FRIA_DEPLOYER_TYPES = [
		"Body governed by public law",
		"Private entity providing public services",
		"Other private entity"
	];

	var FRIA_AFFECTED = [
		"Job applicants or employees",
		"Students or learners",
		"Applicants for or recipients of public benefits",
		"Consumers or customers",
		"Patients or people seeking emergency help",
		"Suspects, defendants or people in contact with law enforcement",
		"Migrants, asylum seekers or travellers",
		"Members of the public in a public space",
		"Other"
	];

	var FRIA_VULNERABLE = [
		"Children",
		"Elderly people",
		"Persons with disabilities",
		"People in financial hardship",
		"People in a dependent position (employees, detainees, asylum seekers)",
		"Minority or under-represented groups",
		"Other"
	];

	// Rights from the EU Charter of Fundamental Rights most often engaged by
	// Annex III uses. The Article number is the Charter's.
	var FRIA_RIGHTS = [
		"Human dignity (Art. 1)",
		"Respect for private and family life (Art. 7)",
		"Protection of personal data (Art. 8)",
		"Freedom of expression and information (Art. 11)",
		"Freedom of assembly and association (Art. 12)",
		"Right to education (Art. 14)",
		"Freedom to choose an occupation and right to work (Art. 15)",
		"Right to asylum and protection on removal (Arts. 18 and 19)",
		"Non-discrimination (Art. 21)",
		"Equality between women and men (Art. 23)",
		"Rights of the child (Art. 24)",
		"Rights of the elderly (Art. 25)",
		"Integration of persons with disabilities (Art. 26)",
		"Fair and just working conditions (Art. 31)",
		"Social security and social assistance (Art. 34)",
		"Health care (Art. 35)",
		"Consumer protection (Art. 38)",
		"Right to good administration (Art. 41)",
		"Right to an effective remedy and to a fair trial (Art. 47)",
		"Presumption of innocence and right of defence (Art. 48)"
	];

	var FRIA_SEVERITY = [
		"Negligible - a minor, short-lived effect on the right that people overcome without difficulty",
		"Limited - a real interference people can overcome with some difficulty",
		"Significant - a serious interference that is hard to reverse or affects many people",
		"Maximum - an irreversible interference, or one that denies access to an essential service, liberty or livelihood"
	];
	var FRIA_LIKELIHOOD = [
		"Negligible - it does not seem possible in this deployment",
		"Limited - it seems unlikely in this deployment",
		"Significant - it seems possible in this deployment",
		"Maximum - it is expected to happen in this deployment"
	];

	function friaApplicability(a) {
		var area = a.annexIIIArea || "";
		if (!area) return { status: "Not determined", detail: "Select the Annex III area first." };
		if (area === "Not sure") return { status: "Check", detail: "Confirm whether the system is high-risk under Annex III before relying on this result." };
		if (area === "Not an Annex III high-risk system") return { status: "Not required", detail: "Article 27 applies only to high-risk systems under Article 6(2), that is the Annex III list. You can still use this assessment voluntarily." };
		if (area.indexOf("2.") === 0) return { status: "Not required", detail: "Article 27(1) excludes systems intended for use in the critical infrastructure area of Annex III point 2." };
		if (area.indexOf("5(b)") === 0 || area.indexOf("5(c)") === 0) return { status: "Required", detail: "Every deployer of a system under Annex III point 5(b) or 5(c) must carry out a FRIA, whether public or private." };
		if (a.deployerType === "Body governed by public law" || a.deployerType === "Private entity providing public services") {
			return { status: "Required", detail: "Bodies governed by public law and private entities providing public services must carry out a FRIA before deploying an Annex III high-risk system." };
		}
		if (a.deployerType === "Other private entity") return { status: "Not required", detail: "A private deployer that does not provide public services is not in scope of Article 27 for this Annex III area. A DPIA may still be required under the GDPR." };
		return { status: "Not determined", detail: "Select the type of deployer." };
	}

	var FRIA_STEPS = [
		{
			key: "scope",
			title: "Scope and applicability",
			intro: "Article 27 requires certain deployers of high-risk AI systems to assess the impact on fundamental rights before first use. The obligation sits with the deployer, not the provider, and applies with the other Annex III high-risk obligations, from 2 December 2027 (Regulation (EU) 2026/1744).",
			sources: [{ label: "EU AI Act, Article 27", url: AIA_ART27_URL }, { label: "ISO/IEC 42005:2025, AI system impact assessment (method guidance)", url: "https://www.iso.org/standard/42005" }],
			questions: [
				{ id: "name", type: "text", label: "AI system and deployment name" },
				{ id: "description", type: "textarea", label: "What the system does and the decision or process it supports" },
				{ id: "deployerType", type: "select", label: "What kind of deployer are you?", options: FRIA_DEPLOYER_TYPES },
				{ id: "annexIIIArea", type: "select", label: "Which Annex III area does the intended purpose fall under?", options: FRIA_ANNEX_III },
				{ id: "provider", type: "text", label: "Provider of the system, and the version or release assessed" },
				{ id: "firstUseDate", type: "date", label: "Planned date of first use" }
			]
		},
		{
			key: "process",
			title: "Process, period and frequency",
			intro: "Article 27(1)(a) and (b): describe the deployer's process the system is used in, in line with its intended purpose, and how long and how often it is used.",
			questions: [
				{ id: "deployerProcess", type: "textarea", label: "Describe the process in which the system is used, who uses it, and what happens to its output" },
				{ id: "intendedPurposeAligned", type: "select", label: "Is the use within the intended purpose stated in the provider's instructions for use?", options: ["Yes", "Partially", "No", "Not sure"],
					note: { label: "Where does the use go beyond the stated purpose?", visibleIf: function (v) { return v === "Partially" || v === "No" || v === "Not sure"; } } },
				{ id: "usePeriod", type: "text", label: "Period of use (for example a pilot of six months, or indefinite)" },
				{ id: "useFrequency", type: "select", label: "How often is the system used on individuals?", options: ["Occasionally", "Regularly (daily or weekly)", "Continuously or for every case"] }
			]
		},
		{
			key: "affected",
			title: "People affected",
			intro: "Article 27(1)(c): the categories of natural persons and groups likely to be affected by its use in this specific context.",
			questions: [
				{ id: "affectedCategories", type: "multiselect", label: "Who is affected by the system's output?", options: FRIA_AFFECTED,
					note: { label: "Specify", visibleIf: function (v) { return (v || []).indexOf("Other") !== -1; } } },
				{ id: "friaVulnerable", type: "multiselect", label: "Are any of them in a vulnerable situation? Leave blank if none.", options: FRIA_VULNERABLE,
					note: { label: "Specify", visibleIf: function (v) { return (v || []).indexOf("Other") !== -1; } } },
				{ id: "affectedScale", type: "select", label: "Roughly how many people are affected each year?", options: ["Fewer than 100", "100 to 10,000", "10,000 to 1 million", "More than 1 million"] },
				{ id: "affectedAware", type: "select", label: "Are affected people told that a high-risk AI system is used in decisions about them (Article 26(11))?", options: ["Yes", "Planned", "No"] }
			]
		},
		{
			key: "risks",
			title: "Risks of harm to rights",
			intro: "Article 27(1)(d): the specific risks of harm likely to affect those people, taking into account the information the provider gives under Article 13. Rate the worst credible case before any of the measures in the next steps.",
			questions: [
				{ id: "rightsAtRisk", type: "multiselect", label: "Which fundamental rights could the system interfere with?", options: FRIA_RIGHTS },
				{ id: "harmsDescription", type: "textarea", label: "Describe the specific harms: what could go wrong, for whom, and how it would show up (a wrongful refusal, a biased score, an intrusive inference)" },
				{ id: "providerInfoReviewed", type: "select", label: "Have the provider's instructions for use been reviewed, including known limitations, accuracy levels and foreseeable misuse?", options: ["Yes", "Partially", "No"] },
				{ id: "biasEvaluated", type: "select", label: "Has the output been checked for different error rates or outcomes across groups in your own population?", options: ["Yes", "Planned", "No", "Not possible with the data available"],
					note: { label: "What was found, or why it cannot be done?", visibleIf: function (v) { return !!v; } } },
				{ id: "friaInherentSeverity", type: "select", label: "Inherent severity: how serious would the interference be?", options: FRIA_SEVERITY },
				{ id: "friaInherentLikelihood", type: "select", label: "Inherent likelihood: how likely is it in this deployment?", options: FRIA_LIKELIHOOD }
			]
		},
		{
			key: "oversight",
			title: "Human oversight",
			intro: "Article 27(1)(e): how the human oversight measures in the instructions for use are implemented. Article 26(2) requires the people assigned to have the competence, training, authority and support they need.",
			questions: [
				{ id: "oversightAssigned", type: "yesno", label: "Are named people or roles assigned to oversee the system's output?",
					note: { label: "Which roles?", visibleIf: function (v) { return v === "Yes"; } } },
				{ id: "oversightCompetence", type: "select", label: "Do they have the competence, training and authority to disregard or override the output?", options: ["Yes", "Partially", "No"] },
				{ id: "oversightMode", type: "select", label: "When does a human act on an individual case?", options: ["Before every decision takes effect", "On flagged or contested cases only", "After the fact, by sampling", "No human review"] },
				{ id: "automationBias", type: "select", label: "Are reviewers protected against automation bias (output shown with its confidence and limitations, a reason required to follow it in sensitive cases, workload that allows real review)?", options: ["Yes", "Partially", "No"] }
			]
		},
		{
			key: "measures",
			title: "Measures, governance and complaints",
			intro: "Article 27(1)(f): the measures to take if the risks materialise, including internal governance and complaint mechanisms.",
			questions: [
				{ id: "mitigationMeasures", type: "textarea", label: "Which measures reduce the risks identified (thresholds, exclusions, second review, data quality checks, limits on scope)?" },
				{ id: "materialiseMeasures", type: "textarea", label: "What happens if a risk materialises: who is told, how affected people are contacted, and how decisions are corrected?" },
				{ id: "suspensionProcess", type: "select", label: "Is there a process to suspend use and inform the provider and the authority where the system presents a risk or a serious incident occurs (Article 26(5))?", options: ["Yes", "Partially", "No"] },
				{ id: "complaintMechanism", type: "select", label: "Can affected people complain or contest an outcome?", options: ["Yes", "Planned", "No"] },
				{ id: "explanationProcess", type: "select", label: "Can you give an affected person a clear explanation of the role the system played in a decision about them (Article 86)?", options: ["Yes", "Planned", "No"] },
				{ id: "friaGovernance", type: "text", label: "Who owns the FRIA and approves the deployment?" },
				{ id: "friaResidualSeverity", type: "select", label: "Residual severity, with every measure above in place", options: FRIA_SEVERITY },
				{ id: "friaResidualLikelihood", type: "select", label: "Residual likelihood, with every measure above in place", options: FRIA_LIKELIHOOD }
			]
		},
		{
			key: "links",
			title: "DPIA link, notification and review",
			intro: "Article 27(4), as amended by Regulation (EU) 2026/1744: where a DPIA under Article 35 GDPR already covers some of these points, the FRIA can cross-refer to the relevant sections of it or incorporate them rather than repeating them. Article 27(3): the deployer notifies the market surveillance authority of the results using the AI Office template.",
			questions: [
				{ id: "friaDpia", type: "select", label: "Has a DPIA been carried out for the same processing?", options: ["Yes", "In progress", "No", "Not applicable (no personal data)"],
					note: { label: "Reference or date of the DPIA", visibleIf: function (v) { return v === "Yes" || v === "In progress"; } } },
				{ id: "priorAssessmentReused", type: "select", label: "Does this assessment rely on an earlier FRIA or an impact assessment by the provider (Article 27(2))?", options: ["No", "Yes, and it still reflects this deployment", "Yes, but the deployment has changed"] },
				{ id: "authorityNotified", type: "select", label: "Has the market surveillance authority been notified of the results?", options: ["Yes", "Not yet", "Exempt under Article 46(1)"] },
				{ id: "friaReviewDate", type: "date", label: "Next review date, or when any element above changes" }
			]
		}
	];

	function friaResult(a) {
		var app = friaApplicability(a);
		var factors = [];
		var inh = riskLevelFor(FRIA_SEVERITY.indexOf(a.friaInherentSeverity), FRIA_LIKELIHOOD.indexOf(a.friaInherentLikelihood));
		var res = riskLevelFor(FRIA_SEVERITY.indexOf(a.friaResidualSeverity), FRIA_LIKELIHOOD.indexOf(a.friaResidualLikelihood));

		if (app.status === "Check") factors.push({ title: "Classification not settled", detail: app.detail, severity: "high" });
		if (a.intendedPurposeAligned === "No") factors.push({ title: "Use outside the intended purpose", detail: "Using a high-risk system outside its intended purpose can make the deployer a provider under Article 25(1)(c), with the full provider obligations. Bring the use back within the instructions or take legal advice.", severity: "high" });
		else if (a.intendedPurposeAligned === "Partially" || a.intendedPurposeAligned === "Not sure") factors.push({ title: "Intended purpose not confirmed", detail: "Check the use against the provider's instructions for use. A use beyond the intended purpose can shift provider obligations to you.", severity: "medium" });
		if (!(a.affectedCategories || []).length) factors.push({ title: "Affected people not identified", detail: "Article 27(1)(c) requires the categories of people and groups likely to be affected.", severity: "medium" });
		if (a.affectedAware === "No") factors.push({ title: "People are not told", detail: "Deployers of Annex III systems that make or assist decisions about natural persons must inform them that they are subject to the system (Article 26(11)).", severity: "medium" });
		if (!(a.rightsAtRisk || []).length) factors.push({ title: "No rights identified", detail: "An Annex III use almost always engages at least non-discrimination and data protection. Record which rights are engaged, even where the risk is low.", severity: "medium" });
		if (a.providerInfoReviewed === "No" || a.providerInfoReviewed === "Partially") factors.push({ title: "Provider information not fully reviewed", detail: "Article 27(1)(d) requires the risk analysis to take the provider's Article 13 information into account: limitations, accuracy and foreseeable misuse.", severity: "medium" });
		if (a.biasEvaluated === "No") factors.push({ title: "No check for unequal outcomes", detail: "Without checking error rates or outcomes across groups in your own population, a non-discrimination risk cannot be rated with confidence.", severity: "medium" });
		if (!inh) factors.push({ title: "Inherent risk not rated", detail: "Rate severity and likelihood so the effect of the measures can be shown.", severity: "low" });
		if (a.oversightAssigned !== "Yes") factors.push({ title: "No assigned human oversight", detail: "Article 26(2) requires the deployer to assign human oversight to people with the necessary competence, training and authority.", severity: "high" });
		else if (a.oversightCompetence === "No" || a.oversightCompetence === "Partially") factors.push({ title: "Oversight without full competence or authority", detail: "Oversight only counts if the people assigned can understand the output and are empowered to disregard or override it.", severity: "medium" });
		if (a.oversightMode === "No human review") factors.push({ title: "No human review of individual cases", detail: "Describe the oversight measures from the instructions for use and how they are implemented (Article 27(1)(e)). Where decisions have legal or similarly significant effects, Article 22 GDPR applies as well.", severity: "high" });
		if (a.automationBias === "No") factors.push({ title: "Automation bias not addressed", detail: "Article 14(4)(b) expects oversight that stays aware of the tendency to over-rely on the output.", severity: "medium" });
		if (!a.materialiseMeasures) factors.push({ title: "No plan for when a risk materialises", detail: "Article 27(1)(f) requires the measures to take if the risks materialise.", severity: "medium" });
		if (a.suspensionProcess === "No") factors.push({ title: "No suspension and reporting process", detail: "Article 26(5) requires deployers to inform the provider and the authority and suspend use where the system presents a risk, and to report serious incidents.", severity: "medium" });
		if (a.complaintMechanism === "No") factors.push({ title: "No complaint mechanism", detail: "Article 27(1)(f) names complaint mechanisms explicitly. Give affected people a way to contest an outcome.", severity: "high" });
		if (a.explanationProcess === "No") factors.push({ title: "No way to explain decisions", detail: "Article 86 gives affected people a right to a clear and meaningful explanation of the system's role in decisions with legal or similarly significant effects.", severity: "medium" });
		if (a.friaDpia === "No") factors.push({ title: "No DPIA alongside the FRIA", detail: "Where personal data is processed, an Annex III use will almost always need a DPIA. Article 27(4) lets the FRIA cross-refer to it or incorporate relevant parts of it rather than repeat them.", severity: "medium" });
		if (a.priorAssessmentReused === "Yes, but the deployment has changed") factors.push({ title: "Earlier assessment out of date", detail: "Article 27(2) requires the assessment to be updated where any of its elements has changed.", severity: "medium" });
		if (app.status === "Required" && a.authorityNotified === "Not yet") factors.push({ title: "Authority not yet notified", detail: "Notify the market surveillance authority of the results, using the AI Office template, before first use (Article 27(3)).", severity: "medium" });
		// RISK_MATRIX also produces "Very High", which LEVELS does not hold.
		var ORDER = ["Low", "Medium", "High", "Very High"];
		if (inh && res && ORDER.indexOf(res) > ORDER.indexOf(inh)) factors.push({ title: "Residual above inherent", detail: "The residual rating is higher than the inherent one. Check both ratings.", severity: "medium" });
		if (res === "High" || res === "Very High") factors.push({ title: "High residual risk to rights", detail: "Do not deploy until further measures bring the risk down, or the decision to accept it is taken and recorded at the right level.", severity: "high" });

		var level = res || inh || "Not rated";
		var verdict = "FRIA " + app.status.toLowerCase() + (res ? " - residual risk " + res.toLowerCase() : (inh ? " - inherent risk " + inh.toLowerCase() : ""));
		return {
			badgeLevel: (res || inh) === "Very High" ? "High" : (res || inh || "Not Applicable"),
			badgeText: verdict,
			verdictDetail: app.detail,
			stats: [
				["Applicability", app.status, "Article 27(1)"],
				["Inherent risk", inh || "Not rated", "before measures"],
				["Residual risk", res || "Not rated", "with every measure in place"],
				["Rights engaged", String((a.rightsAtRisk || []).length), "from the Charter"]
			],
			tables: [],
			factors: factors,
			help: "This follows the elements of Article 27(1) and is decision support, not a legal determination. The severity and likelihood bands use the same matrix as the Full DPIA. The AI Office template, once published, is the format for notifying the authority. For the method of the assessment itself, ISO/IEC 42005:2025 gives guidance on AI system impact assessments; it supports the Article 27 points but does not replace them.",
			historyLabel: verdict,
			level: level
		};
	}

	/* ---------------- TC-03: GENERATIVE AI RISK ASSESSMENT ----------------
	 * Questions are written once and mapped to two published lists: the twelve
	 * risks of the NIST Generative AI Profile (NIST AI 600-1) and the OWASP Top
	 * 10 for LLM Applications (2025). MITRE ATLAS is used for threat modelling.
	 * Each check below names the question it reads, the answers that count as
	 * a gap, and what it maps to. The coverage tables are derived from these. */

	var NIST_GAI_RISKS = [
		"CBRN information or capabilities",
		"Confabulation",
		"Dangerous, violent or hateful content",
		"Data privacy",
		"Environmental impacts",
		"Harmful bias and homogenization",
		"Human-AI configuration",
		"Information integrity",
		"Information security",
		"Intellectual property",
		"Obscene, degrading and/or abusive content",
		"Value chain and component integration"
	];

	var OWASP_LLM = [
		"LLM01 Prompt Injection",
		"LLM02 Sensitive Information Disclosure",
		"LLM03 Supply Chain",
		"LLM04 Data and Model Poisoning",
		"LLM05 Improper Output Handling",
		"LLM06 Excessive Agency",
		"LLM07 System Prompt Leakage",
		"LLM08 Vector and Embedding Weaknesses",
		"LLM09 Misinformation",
		"LLM10 Unbounded Consumption"
	];

	var GAI_PATTERNS = [
		"Internal assistant or chat",
		"Customer-facing chat or assistant",
		"Search or question answering over our own documents (RAG)",
		"Agent that calls tools or other systems",
		"Content generation (text, images, audio, video)",
		"Code generation"
	];

	var GAI_PROMPT_DATA = [
		"Personal data",
		"Special category data",
		"Confidential business information",
		"Source code or credentials",
		"None of these"
	];

	function gaiHasRag(a) { return (a.gaiPatterns || []).indexOf(GAI_PATTERNS[2]) !== -1; }
	function gaiHasAgent(a) { return (a.gaiPatterns || []).indexOf(GAI_PATTERNS[3]) !== -1; }
	function gaiPublicFacing(a) { return (a.gaiPatterns || []).indexOf(GAI_PATTERNS[1]) !== -1 || a.gaiUsers === "The public"; }
	function gaiPersonalData(a) { var d = a.gaiPromptData || []; return d.indexOf("Personal data") !== -1 || d.indexOf("Special category data") !== -1; }

	var GAI_STEPS = [
		{
			key: "profile",
			title: "System profile",
			intro: "Describe the generative AI system as it is deployed. The answers decide which of the later questions apply. For the EU AI Act classification of the same system, use the AI Risk Assessment; this tool covers the risks specific to generative models.",
			sources: [
				{ label: "NIST AI 600-1, Generative AI Profile", url: NIST_AI_600_1_URL },
				{ label: "OWASP Top 10 for LLM Applications", url: OWASP_LLM_URL },
				{ label: "MITRE ATLAS", url: MITRE_ATLAS_URL }
			],
			questions: [
				{ id: "name", type: "text", label: "System or use case name" },
				{ id: "description", type: "textarea", label: "What it does, for whom, and what it is connected to" },
				{ id: "gaiPatterns", type: "multiselect", label: "Which patterns describe it?", options: GAI_PATTERNS },
				{ id: "gaiModelSource", type: "select", label: "Where does the model come from?", options: ["Third-party model through an API", "Open-weight model we host", "Third-party or open model we fine-tuned", "Model we trained ourselves"] },
				{ id: "gaiUsers", type: "select", label: "Who uses it?", options: ["Staff only", "Selected business partners", "The public"] },
				{ id: "gaiPromptData", type: "multiselect", label: "What can end up in prompts, retrieved context or outputs?", options: GAI_PROMPT_DATA }
			]
		},
		{
			key: "input",
			title: "Inputs and prompts",
			intro: "Prompt injection is the top item on the OWASP list: instructions hidden in user input or in content the system reads can override its own instructions.",
			questions: [
				{ id: "gaiUntrustedContent", type: "yesno", label: "Does the system read content it does not control (web pages, emails, uploaded files, third-party documents)?" },
				{ id: "gaiInjectionTested", type: "select", label: "Has it been tested against direct and indirect prompt injection?", options: ["Yes, before release and on every major change", "Once", "No"] },
				{ id: "gaiSystemPromptSecrets", type: "select", label: "Does the system prompt or configuration hold secrets, credentials, or access rules the model is trusted to enforce?", options: ["No", "Yes", "Not sure"] },
				{ id: "gaiInputFiltering", type: "select", label: "Are inputs screened before they reach the model (length limits, known attack patterns, content classification)?", options: ["Yes", "Partially", "No"] }
			]
		},
		{
			key: "data",
			title: "Data, privacy and intellectual property",
			questions: [
				{ id: "gaiProviderUse", type: "select", label: "Can the model provider retain prompts or use them for training?", options: ["No, contractually excluded", "Retained for abuse monitoring only", "Yes", "Not sure", "Not applicable (self-hosted)"] },
				{ id: "gaiOutputLeakCheck", type: "select", label: "Are outputs checked for personal or confidential data before they are shown or stored?", options: ["Yes", "Partially", "No"] },
				{ id: "gaiRagPermissions", type: "select", label: "Does retrieval respect each user's own access rights, so the assistant cannot surface a document the user could not open?", options: ["Yes", "Partially", "No"],
					visibleIf: gaiHasRag },
				{ id: "gaiEmbeddingStore", type: "select", label: "Is the vector store protected like the source data (access control, encryption, deletion when the source is deleted)?", options: ["Yes", "Partially", "No"],
					visibleIf: gaiHasRag },
				{ id: "gaiIpCheck", type: "select", label: "Are outputs used externally checked for third-party copyrighted material, and are the licence terms of the model and its training data understood?", options: ["Yes", "Partially", "No", "Outputs are not used externally"] }
			]
		},
		{
			key: "output",
			title: "Outputs and accuracy",
			intro: "Confabulation (NIST) and misinformation (OWASP) are the same problem seen from two sides: fluent output that is wrong.",
			questions: [
				{ id: "gaiOutputHandling", type: "select", label: "Is model output passed to another system (rendered as HTML, run as code or SQL, used in an API call) without validation?", options: ["No, it is validated or only shown as text", "Yes", "Not sure"] },
				{ id: "gaiGrounding", type: "select", label: "Are answers grounded in sources and shown with citations or a confidence signal?", options: ["Yes", "Partially", "No", "Not applicable"] },
				{ id: "gaiHumanReview", type: "select", label: "Is output reviewed by a person before it is relied on for a decision or sent outside the organization?", options: ["Always", "For high-impact uses", "No"] },
				{ id: "gaiContentFilters", type: "select", label: "Are there filters for violent, hateful, abusive, sexual and dangerous (including CBRN) content, in both prompts and outputs?", options: ["Yes, tested", "Yes, provider defaults only", "No"] },
				{ id: "gaiDisclosure", type: "select", label: "Are people told when they interact with AI, and is synthetic content marked as such (EU AI Act Article 50)?", options: ["Yes", "Partially", "No", "Not applicable"] }
			]
		},
		{
			key: "agency",
			title: "Agency, supply chain and consumption",
			questions: [
				{ id: "gaiToolPermissions", type: "select", label: "What can the system do through its tools?", options: ["Nothing beyond producing text", "Read-only access", "Limited write actions", "Broad write or transactional actions"],
					visibleIf: gaiHasAgent },
				{ id: "gaiApproval", type: "select", label: "Do high-impact actions need human approval?", options: ["Yes", "Some", "No"],
					visibleIf: function (a) { return gaiHasAgent(a) && (a.gaiToolPermissions === "Limited write actions" || a.gaiToolPermissions === "Broad write or transactional actions"); } },
				{ id: "gaiProvenance", type: "select", label: "Are the model, its version and its third-party components documented (model card, licence, an AI bill of materials)?", options: ["Yes", "Partially", "No"] },
				{ id: "gaiTrainingDataVetted", type: "select", label: "Is fine-tuning or training data vetted for poisoning, provenance and quality?", options: ["Yes", "Partially", "No"],
					visibleIf: function (a) { return a.gaiModelSource === "Third-party or open model we fine-tuned" || a.gaiModelSource === "Model we trained ourselves"; } },
				{ id: "gaiRateLimits", type: "select", label: "Are there rate limits, token budgets and cost alerts?", options: ["Yes", "Partially", "No"] }
			]
		},
		{
			key: "testing",
			title: "Testing, monitoring and people",
			questions: [
				{ id: "gaiRedTeam", type: "select", label: "Has the system been red-teamed or adversarially tested?", options: ["Yes, including by people outside the build team", "Yes, internally", "No"] },
				{ id: "gaiThreatModel", type: "select", label: "Has a threat model been built against the MITRE ATLAS tactics and techniques?", options: ["Yes", "Partially", "No"] },
				{ id: "gaiBiasEval", type: "select", label: "Have outputs been evaluated for harmful bias or stereotyping across groups?", options: ["Yes", "Partially", "No"] },
				{ id: "gaiUserGuidance", type: "select", label: "Are users trained on the system's limits, so they do not over-rely on it?", options: ["Yes", "Partially", "No"] },
				{ id: "gaiMonitoring", type: "select", label: "Are prompts and outputs logged and monitored, with a route for reporting and handling AI incidents?", options: ["Yes", "Partially", "No"] },
				{ id: "gaiEnergy", type: "select", label: "Is the energy use or carbon footprint of the system known?", options: ["Yes", "Estimated", "No"] }
			]
		}
	];

	// Each check: question id, answers that are a gap (and their severity),
	// NIST risk indexes and OWASP indexes it maps to, a finding, and an
	// optional applicability test. A check whose question is unanswered or
	// hidden counts as "not assessed".
	var GAI_CHECKS = [
		{ q: "gaiInjectionTested", gaps: { "No": "high", "Once": "medium" }, nist: [8], owasp: [0], title: "Prompt injection not tested", detail: "Test against direct and indirect injection before release and on every change to the prompt, model or connected content." },
		{ q: "gaiSystemPromptSecrets", gaps: { "Yes": "high", "Not sure": "medium" }, nist: [8], owasp: [6], title: "Secrets or rules in the system prompt", detail: "Assume the system prompt can be extracted. Move credentials out and enforce access rules outside the model." },
		{ q: "gaiInputFiltering", gaps: { "No": "medium", "Partially": "low" }, nist: [8, 2], owasp: [0], title: "Inputs not screened", detail: "Screen inputs for length, known attack patterns and harmful content before they reach the model." },
		{ q: "gaiProviderUse", gaps: { "Yes": "high", "Not sure": "medium" }, nist: [3, 11], owasp: [1], title: "Provider may retain or train on prompts", detail: "Confirm the provider's terms and opt out of training, or keep personal and confidential data out of prompts." },
		{ q: "gaiOutputLeakCheck", gaps: { "No": "medium", "Partially": "low" }, nist: [3], owasp: [1], title: "Outputs not checked for leakage", detail: "Check outputs for personal and confidential data before they are shown, stored or sent on.", when: function (a) { return gaiPersonalData(a) || (a.gaiPromptData || []).indexOf("Confidential business information") !== -1; } },
		{ q: "gaiRagPermissions", gaps: { "No": "high", "Partially": "medium" }, nist: [3, 8], owasp: [7, 1], title: "Retrieval ignores user permissions", detail: "Filter retrieved content by the asking user's own access rights, or the assistant becomes a way round them." },
		{ q: "gaiEmbeddingStore", gaps: { "No": "medium", "Partially": "low" }, nist: [3, 8], owasp: [7], title: "Vector store less protected than its source", detail: "Embeddings can be inverted to recover text. Protect the store like the source and delete entries when the source is deleted." },
		{ q: "gaiIpCheck", gaps: { "No": "medium", "Partially": "low" }, nist: [9], owasp: [], title: "Intellectual property not checked", detail: "Check outputs used externally for third-party material and confirm the licence terms of the model." },
		{ q: "gaiOutputHandling", gaps: { "Yes": "high", "Not sure": "medium" }, nist: [8], owasp: [4], title: "Output used without validation", detail: "Treat model output as untrusted input: encode before rendering, and never execute it without validation." },
		{ q: "gaiGrounding", gaps: { "No": "medium", "Partially": "low" }, nist: [1, 7], owasp: [8], title: "Answers not grounded", detail: "Ground answers in sources and show citations, so users can check what the model asserts." },
		{ q: "gaiHumanReview", gaps: { "No": "medium" }, nist: [1, 6], owasp: [8], title: "Output relied on without review", detail: "Require human review before output is used for a decision or leaves the organization." },
		{ q: "gaiContentFilters", gaps: { "No": "high", "Yes, provider defaults only": "low" }, nist: [0, 2, 10], owasp: [], title: "Harmful content not filtered", detail: "Add and test filters for violent, hateful, abusive, sexual and dangerous content in prompts and outputs.", sevIf: function (a, s) { return gaiPublicFacing(a) ? s : (s === "high" ? "medium" : s); } },
		{ q: "gaiDisclosure", gaps: { "No": "medium", "Partially": "low" }, nist: [7], owasp: [], title: "AI use or synthetic content not disclosed", detail: "Tell people when they interact with AI and mark synthetic content, as Article 50 of the EU AI Act requires where it applies." },
		{ q: "gaiToolPermissions", gaps: { "Broad write or transactional actions": "medium" }, nist: [6], owasp: [5], title: "Broad tool permissions", detail: "Scope each tool to the minimum the task needs." },
		{ q: "gaiApproval", gaps: { "No": "high", "Some": "medium" }, nist: [6], owasp: [5], title: "High-impact actions without approval", detail: "Require a human to approve actions that change data, spend money or reach outside the organization." },
		{ q: "gaiProvenance", gaps: { "No": "medium", "Partially": "low" }, nist: [11], owasp: [2], title: "Model and components not documented", detail: "Record the model, version, licence and third-party components, so a vulnerable or withdrawn component can be found." },
		{ q: "gaiTrainingDataVetted", gaps: { "No": "high", "Partially": "medium" }, nist: [8, 11], owasp: [3], title: "Training data not vetted", detail: "Vet fine-tuning and training data for provenance, quality and poisoning." },
		{ q: "gaiRateLimits", gaps: { "No": "medium", "Partially": "low" }, nist: [4], owasp: [9], title: "No limits on consumption", detail: "Set rate limits, token budgets and cost alerts against denial of service and runaway cost." },
		{ q: "gaiRedTeam", gaps: { "No": "medium" }, nist: [0, 2, 8], owasp: [0], title: "Not red-teamed", detail: "Run adversarial testing before release, ideally including people outside the build team.", sevIf: function (a, s) { return gaiPublicFacing(a) ? "high" : s; } },
		{ q: "gaiThreatModel", gaps: { "No": "low", "Partially": "low" }, nist: [8], owasp: [], title: "No ATLAS threat model", detail: "Map the system against the MITRE ATLAS tactics to find attack paths the questionnaire does not cover." },
		{ q: "gaiBiasEval", gaps: { "No": "medium", "Partially": "low" }, nist: [5], owasp: [], title: "Bias not evaluated", detail: "Evaluate outputs for harmful bias and stereotyping across the groups the system serves." },
		{ q: "gaiUserGuidance", gaps: { "No": "medium", "Partially": "low" }, nist: [6, 1], owasp: [8], title: "Users not trained on limits", detail: "Train users on what the system gets wrong, so they do not over-rely on it." },
		{ q: "gaiMonitoring", gaps: { "No": "medium", "Partially": "low" }, nist: [7, 8], owasp: [], title: "No monitoring or incident route", detail: "Log prompts and outputs within privacy limits, monitor for misuse, and give AI incidents a reporting route." },
		{ q: "gaiEnergy", gaps: { "No": "low" }, nist: [4], owasp: [], title: "Energy use unknown", detail: "Estimate the energy use, especially for self-hosted or high-volume systems." }
	];

	function gaiResult(a) {
		var visibleIds = {};
		GAI_STEPS.forEach(function (s) {
			if (s.visibleIf && !s.visibleIf(a)) return;
			s.questions.forEach(function (q) { if (!q.visibleIf || q.visibleIf(a)) visibleIds[q.id] = true; });
		});

		var factors = [];
		var level = "Low";
		var nistState = NIST_GAI_RISKS.map(function () { return { gaps: 0, ok: 0, worst: null }; });
		var owaspState = OWASP_LLM.map(function () { return { gaps: 0, ok: 0, worst: null }; });
		var SEV_ORDER = ["low", "medium", "high"];

		function mark(list, idxs, sev) {
			idxs.forEach(function (i) {
				var s = list[i];
				if (sev) {
					s.gaps++;
					if (!s.worst || SEV_ORDER.indexOf(sev) > SEV_ORDER.indexOf(s.worst)) s.worst = sev;
				} else {
					s.ok++;
				}
			});
		}

		GAI_CHECKS.forEach(function (c) {
			if (!visibleIds[c.q]) return;
			if (c.when && !c.when(a)) return;
			var v = a[c.q];
			if (!v) return;
			var sev = c.gaps[v] || null;
			if (sev && c.sevIf) sev = c.sevIf(a, sev);
			mark(nistState, c.nist, sev);
			mark(owaspState, c.owasp, sev);
			if (sev) {
				factors.push({ title: c.title, detail: c.detail, severity: sev });
				level = escalate(level, sev === "high" ? "High" : (sev === "medium" ? "Medium" : "Low"));
			}
		});

		if (gaiPersonalData(a) && a.gaiProviderUse !== "No, contractually excluded" && a.gaiProviderUse !== "Not applicable (self-hosted)") {
			factors.push({ title: "Personal data sent to a model provider", detail: "Treat the provider as a processor: data processing terms, transfer safeguards, and a privacy assessment of this use.", severity: "medium" });
			level = escalate(level, "Medium");
		}

		factors.sort(function (x, y) { return SEV_ORDER.indexOf(y.severity) - SEV_ORDER.indexOf(x.severity); });

		function status(s) {
			if (s.gaps) return "Gap (" + s.worst + ")";
			if (s.ok) return "Addressed";
			return "Not assessed";
		}
		var nistRows = NIST_GAI_RISKS.map(function (r, i) { return [r, status(nistState[i])]; });
		var owaspRows = OWASP_LLM.map(function (r, i) { return [r, status(owaspState[i])]; });
		var nistGaps = nistState.filter(function (s) { return s.gaps; }).length;
		var owaspGaps = owaspState.filter(function (s) { return s.gaps; }).length;
		var assessed = nistState.filter(function (s) { return s.gaps || s.ok; }).length;

		if (!assessed && !factors.length) {
			return {
				badgeLevel: "Not Applicable", badgeText: "Not assessed",
				verdictDetail: "None of your answers bear on the risks this tool rates, so there is nothing to score. Go back and answer the questions that apply.",
				stats: [], tables: [], factors: [], help: "",
				historyLabel: "Not assessed", level: "Not assessed"
			};
		}
		return {
			badgeLevel: level,
			badgeText: level + " risk",
			verdictDetail: level === "High"
				? "At least one gap is serious enough to fix before release or wider rollout."
				: (level === "Medium" ? "No blocking gap, but several controls are missing or partial. Plan them with owners and dates." : "No significant gaps from your answers. Re-run after major changes to the model, prompts or connected data."),
			stats: [
				["Overall", level, "highest gap found"],
				["NIST risks with a gap", nistGaps + " of 12", assessed + " assessed"],
				["OWASP items with a gap", owaspGaps + " of 10", "LLM Top 10, 2025"],
				["Findings", String(factors.length), "listed below"]
			],
			tables: [
				{ title: "Coverage against the NIST Generative AI Profile", rows: nistRows },
				{ title: "Coverage against the OWASP Top 10 for LLM Applications", rows: owaspRows }
			],
			factors: factors,
			help: "The mapping of questions to NIST and OWASP items is this tool's own, made for triage. \"Not assessed\" means no question you answered touches that item; it is not a pass. CBRN information is only screened through content filters and red-teaming, and needs specialist review for any model that could provide such information.",
			historyLabel: level + " risk - " + nistGaps + " NIST / " + owaspGaps + " OWASP gaps",
			level: level
		};
	}

	/* ---------------- TC-02: TRANSFER IMPACT ASSESSMENT ----------------
	 * The six steps of EDPB Recommendations 01/2020 (version 2.0). Steps 3 and 4
	 * are skipped where the transfer rests on an adequacy decision or the
	 * EU-US Data Privacy Framework, with the same rule as tiaNeeded() above. */

	var TIA_TECH_MEASURES = [
		"Encryption at rest with keys held only by the exporter or in the EEA",
		"Encryption in transit end to end",
		"Pseudonymisation, with the additional information held only by the exporter",
		"Split or multi-party processing, so no single importer can read the data",
		"Data stays in the EEA; the importer has no access in the clear",
		"None"
	];
	var TIA_CONTRACT_MEASURES = [
		"Obligation to notify the exporter of any access request, where legally permitted",
		"Obligation to challenge requests and seek interim measures",
		"Transparency on the laws and past requests the importer is subject to",
		"Right for the exporter to suspend or terminate the transfer",
		"None"
	];
	var TIA_ORG_MEASURES = [
		"Internal policy for handling public authority requests",
		"Record of requests received and responses given",
		"Transparency reports published by the importer",
		"Data minimisation before transfer",
		"None"
	];

	// Added 2026-10-03 (TC-06). A transfer inventory is worked through as a
	// contract action per importer: no action, a new agreement with the clauses,
	// an amendment adding them, either of those plus supplementary measures, or
	// controller-to-controller clauses. The full TIA decides which.
	var TIA_CONTRACT_STATES = [
		"Already in a signed contract with the importer (2021 clauses)",
		"There is a data processing agreement, but without the 2021 clauses",
		"No contract covering this data yet"
	];
	function tiaNeedsClauses(a) {
		return /^Standard contractual clauses/.test(a.tiaTool || "") || a.tiaTool === "None identified yet";
	}
	function tiaModuleFor(a) {
		var ex = a.tiaExporterRole, im = a.tiaImporterRole;
		if (!ex || !im) return "";
		var imCtrl = im === "Controller";
		if (ex === "Controller") return imCtrl ? "Module 1: controller to controller" : "Module 2: controller to processor";
		return imCtrl ? "Module 4: processor to controller" : "Module 3: processor to processor";
	}
	function tiaContractAction(a, outcome) {
		var tool = a.tiaTool || "";
		var mod = tiaModuleFor(a);
		var modShort = mod ? mod.split(":")[0] : "the right module";
		var c2c = mod.indexOf("Module 1") === 0 || mod.indexOf("Module 4") === 0;
		if (outcome === "No TIA needed") return { short: "None for the transfer", detail: "The transfer needs no clauses. Where the importer is a processor, an Article 28 agreement is still required.", severity: "low" };
		if (outcome === "Check certification") return { short: "Confirm certification", detail: "Confirm the certification first. If it does not cover this data, put the standard contractual clauses (" + modShort + ") in place and complete Steps 3 and 4.", severity: "medium" };
		if (outcome === "Wrong transfer tool") return { short: "Replace the derogation", detail: "Replace the derogation with an Article 46 tool, normally the standard contractual clauses (" + modShort + ").", severity: "high" };
		if (!tiaNeedsClauses(a)) return null;
		if (outcome === "Do not transfer, or suspend" && tool !== "None identified yet") return { short: "Do not sign or renew", detail: "Do not sign or renew the contract for this transfer until it can be protected, and suspend it if it is already running. Clauses alone do not close the gap Step 3 found.", severity: "high" };
		var state = a.tiaContractState || "";
		var plus = outcome === "Proceed with supplementary measures";
		var tail = plus ? ", together with the supplementary measures from Step 4 (the contractual ones written into the agreement)" : "";
		var action;
		if (state === TIA_CONTRACT_STATES[0]) {
			action = plus ? { short: "Add supplementary measures", detail: "The clauses are in place. Add the supplementary measures from Step 4, writing the contractual ones into the agreement.", severity: "medium" }
				: { short: "No change", detail: "The clauses are already in a signed contract. Keep them under review at the re-evaluation date.", severity: "low" };
		} else if (c2c) {
			action = { short: "Clauses for a controller importer", detail: "Sign the standard contractual clauses for a controller importer (" + modShort + ")" + tail + ". No Article 28 agreement is needed where the importer is a controller.", severity: "medium" };
		} else if (state === TIA_CONTRACT_STATES[1]) {
			action = { short: plus ? "Amend agreement + measures" : "Amend agreement", detail: "Amend the existing data processing agreement to incorporate the standard contractual clauses (" + modShort + ")" + tail + ". The clauses must prevail over any conflicting term.", severity: "medium" };
		} else if (state === TIA_CONTRACT_STATES[2]) {
			action = { short: plus ? "New agreement + measures" : "New agreement", detail: "Sign the standard contractual clauses (" + modShort + "), on their own or in a new data processing agreement" + tail + ". Modules 2 and 3 already contain the Article 28 terms, so no separate agreement is needed for them.", severity: "medium" };
		} else {
			action = { short: "Not determined", detail: "Say where the clauses stand today (Step 2) to see the contract action.", severity: "low" };
		}
		if (tool === "None identified yet") action.detail += " Do this before the transfer starts, then complete Steps 3 and 4.";
		if (outcome === "Incomplete") action.detail += " This is provisional until Step 3 is complete.";
		return action;
	}

	function tiaStepsNeeded(a) {
		return a.tiaTool !== "Adequacy decision" && a.tiaTool !== "EU-US Data Privacy Framework (certified US recipient)";
	}

	var TIA_STEPS = [
		{
			key: "map",
			title: "Step 1: Know your transfer",
			intro: "Map the transfer, including onward transfers and remote access. Remote access from a third country is a transfer. Check that the data transferred is adequate, relevant and limited to what is necessary. An importer that received the data under Module 1, 2 or 3 of the 2021 standard contractual clauses can rely on the model clauses of the Council of Europe or of the Ibero-American Data Protection Network (RIPD) for its onward transfers, on the conditions set in EDPB Statement 3/2026 of 10 November 2026 and in question 34 of the Commission's questions and answers on the clauses: the module that matches the parties' roles, where those clauses have one (the RIPD clauses have none for processor to processor); annexes completed with Annex I.B of the 2021 clauses in mind, purpose limitation and the higher protection of sensitive data kept; and all its duties under the 2021 clauses kept, Clauses 11(e) and 13(b) included. A recipient that transfers the data further on the basis of adequacy under those clauses should do so only to a country that also has a Commission adequacy decision.",
			sources: [
				{ label: "EDPB Recommendations 01/2020", url: EDPB_REC_01_2020_URL },
				{ label: "EDPB Statement 3/2026", url: EDPB_STATEMENT_3_2026_URL },
				{ label: "Commission SCC questions and answers, question 34", url: EC_SCC_QA_URL }
			],
			questions: [
				{ id: "name", type: "text", label: "Transfer name (importer and service)" },
				{ id: "tiaExporterRole", type: "select", label: "Your role as exporter", options: ["Controller", "Processor"] },
				{ id: "tiaImporterRole", type: "select", label: "The importer's role", options: ["Controller", "Processor", "Sub-processor"] },
				{ id: "tiaCountries", type: "multiselect", label: "Destination countries, including where the data can be accessed from", options: COUNTRIES_REGIONS },
				{ id: "tiaData", type: "multiselect", label: "Categories of data transferred", options: DATA_CATEGORIES },
				{ id: "tiaFormat", type: "select", label: "How does the importer handle the data?", options: ["Stores or processes it in the clear", "Stores it encrypted, without the keys", "Remote access only, for support or administration", "Receives pseudonymised data only"] },
				{ id: "tiaImporterGdpr", type: "select", label: "Is the importer's processing itself subject to the GDPR under Article 3(2), for example because it offers goods or services to people in the EU or monitors them there?", options: ["No", "Yes", "Not sure"] },
				{ id: "tiaOnward", type: "yesno", label: "Will the importer transfer the data on to others (sub-processors, group companies)?",
					note: { label: "To whom and where?", visibleIf: function (v) { return v === "Yes"; } } },
				{ id: "tiaMinimised", type: "select", label: "Is the data limited to what the importer needs?", options: ["Yes", "Partially", "No"] }
			]
		},
		{
			key: "tool",
			title: "Step 2: Identify the transfer tool",
			intro: "An adequacy decision first; otherwise an Article 46 safeguard. The Article 49 derogations are exceptions, interpreted restrictively, and not suited to regular or systematic transfers. The EDPB and the Commission recognise the Council of Europe and RIPD model clauses only for an importer's onward transfers of data it received under the 2021 standard contractual clauses; for the transfer out of the EEA, the 2021 clauses remain the standard contractual clauses (EDPB Statement 3/2026 of 10 November 2026; the Commission's questions and answers on the clauses, question 34).",
			sources: [
				{ label: "EDPB Statement 3/2026", url: EDPB_STATEMENT_3_2026_URL },
				{ label: "Commission SCC questions and answers, question 34", url: EC_SCC_QA_URL }
			],
			questions: [
				{ id: "tiaTool", type: "select", label: "Which tool does the transfer rely on?", options: TRANSFER_SAFEGUARDS },
				{ id: "tiaDpfScope", type: "select", label: "Does the recipient's Data Privacy Framework certification cover this type of data (for example HR data) and is it active?", options: ["Yes", "No", "Not checked"],
					visibleIf: function (a) { return a.tiaTool === "EU-US Data Privacy Framework (certified US recipient)"; } },
				{ id: "tiaSccModule", type: "select", label: "Which module of the standard contractual clauses (Decision 2021/914)?", options: ["Module 1: controller to controller", "Module 2: controller to processor", "Module 3: processor to processor", "Module 4: processor to controller"],
					visibleIf: function (a) { return /^Standard contractual clauses/.test(a.tiaTool || ""); } },
				{ id: "tiaSccUnmodified", type: "select", label: "Are the clauses used without changes to their text?", options: ["Yes", "No", "Not sure"],
					visibleIf: function (a) { return /^Standard contractual clauses/.test(a.tiaTool || ""); } },
				{ id: "tiaDerogationOccasional", type: "select", label: "Is the transfer occasional and non-repetitive?", options: ["Yes", "No"],
					visibleIf: function (a) { return a.tiaTool === "Derogation for a specific situation"; } },
				{ id: "tiaContractState", type: "select", label: "Where do the clauses stand today with this importer?", options: TIA_CONTRACT_STATES,
					visibleIf: tiaNeedsClauses }
			]
		},
		{
			key: "law",
			title: "Step 3: Assess the law and practice of the destination",
			intro: "Assess whether anything in the law or practice of the destination country may undermine the protection of the transfer tool, in the circumstances of this transfer. Use relevant, objective, reliable, verifiable and publicly available sources, and document them.",
			visibleIf: tiaStepsNeeded,
			questions: [
				{ id: "tiaImporterTriggers", type: "multiselect", label: "Do any of these describe the importer? Each one points to surveillance laws that may apply to it.", options: TIA_TRIGGERS },
				{ id: "tiaPublicAccessLaw", type: "select", label: "Does the destination's law allow public authorities to access the data beyond what is necessary and proportionate in a democratic society, without effective redress?", options: ["No", "Yes", "Unclear"] },
				{ id: "tiaImporterInScope", type: "select", label: "Is the importer, or the data, likely to fall in scope of those laws?", options: ["No", "Yes", "Unclear"],
					visibleIf: function (a) { return a.tiaPublicAccessLaw === "Yes" || a.tiaPublicAccessLaw === "Unclear"; } },
				{ id: "tiaRequestsHistory", type: "select", label: "Has the importer received requests from public authorities for data of this kind?", options: ["No, and it reports this transparently", "Yes", "Unknown"] },
				{ id: "tiaSources", type: "textarea", label: "Sources used for this assessment (laws, case law, reports of authorities and NGOs, the importer's transparency reports)" }
			]
		},
		{
			key: "measures",
			title: "Step 4: Supplementary measures",
			intro: "Where Step 3 finds a problem, identify measures that bring protection up to the EU standard. Contractual and organisational measures on their own will generally not stop a public authority accessing data in the clear; a technical measure is usually what makes the difference.",
			visibleIf: tiaStepsNeeded,
			questions: [
				{ id: "tiaClearAccess", type: "select", label: "Does the importer need the data in the clear to provide the service?", options: ["No", "Yes"] },
				{ id: "tiaTechMeasures", type: "multiselect", label: "Technical measures in place", options: TIA_TECH_MEASURES },
				{ id: "tiaContractMeasures", type: "multiselect", label: "Contractual measures in place", options: TIA_CONTRACT_MEASURES },
				{ id: "tiaOrgMeasures", type: "multiselect", label: "Organisational measures in place", options: TIA_ORG_MEASURES }
			]
		},
		{
			key: "procedure",
			title: "Steps 5 and 6: Procedure and re-evaluation",
			intro: "Take any formal steps the supplementary measures require, and re-evaluate at appropriate intervals or when the law, the importer or the processing changes.",
			questions: [
				{ id: "tiaProcedure", type: "select", label: "Have the procedural steps been completed (clauses signed unmodified, BCRs approved, authority consulted where required)?", options: ["Yes", "In progress", "No", "None needed"] },
				{ id: "tiaReviewDate", type: "date", label: "Next re-evaluation date" },
				{ id: "tiaMonitoring", type: "select", label: "Is someone responsible for monitoring legal developments in the destination and changes at the importer?", options: ["Yes", "No"] },
				{ id: "tiaConclusionNote", type: "textarea", label: "Your conclusion, in your own words" }
			]
		}
	];

	function tiaResult(a) {
		var factors = [];
		var outcome, level;
		var tool = a.tiaTool || "";
		var full = tiaStepsNeeded(a);
		var tech = (a.tiaTechMeasures || []).filter(function (m) { return m !== "None"; });
		var contract = (a.tiaContractMeasures || []).filter(function (m) { return m !== "None"; });
		var org = (a.tiaOrgMeasures || []).filter(function (m) { return m !== "None"; });

		if (!tool) {
			outcome = "Incomplete"; level = "Medium";
			factors.push({ title: "No transfer tool selected", detail: "Step 2 is required before any conclusion can be drawn.", severity: "high" });
		} else if (tool === "None identified yet") {
			outcome = "Do not transfer"; level = "High";
			factors.push({ title: "No transfer tool", detail: "A transfer outside the EEA needs an adequacy decision, an Article 46 safeguard or a valid derogation before it starts.", severity: "high" });
		} else if (tool === "Adequacy decision") {
			outcome = "No TIA needed"; level = "Low";
			factors.push({ title: "Adequacy decision", detail: "Steps 3 and 4 are not needed. Check that the decision covers the destination and, where it is partial, the sector or recipient, and monitor it for changes.", severity: "low" });
		} else if (tool === "EU-US Data Privacy Framework (certified US recipient)") {
			if (a.tiaDpfScope === "Yes") {
				outcome = "No TIA needed"; level = "Low";
				factors.push({ title: "Data Privacy Framework", detail: "The adequacy decision covers certified recipients only. Re-check the certification on the DPF list at each review. The decision is in force but has been challenged before the EU courts. Keep a fallback transfer tool in view: two earlier EU-US frameworks were invalidated by the Court of Justice.", severity: "low" });
			} else {
				outcome = "Check certification"; level = "Medium";
				factors.push({ title: "Certification not confirmed", detail: "The transfer can rely on the DPF only if the recipient's certification is active and covers this type of data. Otherwise use another tool and complete Steps 3 and 4.", severity: "high" });
			}
		} else if (tool === "Derogation for a specific situation") {
			if (a.tiaDerogationOccasional === "No") {
				outcome = "Wrong transfer tool"; level = "High";
				factors.push({ title: "Derogation used for a regular transfer", detail: "Article 49 derogations are interpreted restrictively and are not suited to regular or systematic transfers. A regular transfer needs an Article 46 safeguard.", severity: "high" });
			} else {
				outcome = "Derogation, documented"; level = "Medium";
				factors.push({ title: "Derogation", detail: "Document which Article 49 ground applies and why the transfer is occasional. Derogations are interpreted strictly.", severity: "medium" });
			}
		} else {
			var problem = a.tiaPublicAccessLaw === "Yes" || a.tiaPublicAccessLaw === "Unclear";
			var inScope = a.tiaImporterInScope === "Yes" || a.tiaImporterInScope === "Unclear";
			if (!a.tiaPublicAccessLaw) {
				outcome = "Incomplete"; level = "Medium";
				factors.push({ title: "Step 3 not completed", detail: "Assess the law and practice of the destination before concluding.", severity: "high" });
			} else if (!problem || (problem && a.tiaImporterInScope === "No")) {
				outcome = "Transfer can proceed"; level = "Low";
				factors.push({ title: "No problematic law or practice found", detail: "The transfer tool can be relied on as it stands. Keep the sources from Step 3 on file and re-evaluate at the date set.", severity: "low" });
			} else if (inScope && a.tiaClearAccess === "Yes") {
				outcome = "Do not transfer, or suspend"; level = "High";
				factors.push({ title: "Clear-text access where public authorities can reach it", detail: "Where the importer needs the data in the clear and is subject to laws that go beyond what is necessary and proportionate, the EDPB found no effective technical measure (use cases 6 and 7). Contractual and organisational measures alone will not close the gap. Do not start the transfer, or suspend it.", severity: "high" });
			} else if (inScope && tech.length) {
				outcome = "Proceed with supplementary measures"; level = "Medium";
				factors.push({ title: "Technical measures carry the transfer", detail: "Document why the technical measures prevent access in the clear, and make sure the keys or additional information never leave the exporter's control.", severity: "medium" });
			} else {
				outcome = "Do not transfer, or suspend"; level = "High";
				factors.push({ title: "No effective technical measure", detail: "Laws of concern apply and no technical measure prevents access in the clear. Add an effective technical measure or do not transfer.", severity: "high" });
			}
			if (a.tiaPublicAccessLaw === "Unclear" || a.tiaImporterInScope === "Unclear") factors.push({ title: "Assessment rests on unclear findings", detail: "Unclear answers are treated as a problem. Resolve them with better sources or legal advice.", severity: "medium" });
			if (problem && inScope && !contract.length) factors.push({ title: "No contractual measures", detail: "Contractual measures do not work alone but support technical ones: notification of requests, an obligation to challenge them, and a right to suspend.", severity: "low" });
			if (problem && inScope && !org.length) factors.push({ title: "No organisational measures", detail: "Add a policy for handling public authority requests and keep a record of them.", severity: "low" });
			if (/^Standard contractual clauses/.test(tool) && a.tiaSccUnmodified !== "Yes") factors.push({ title: "Clauses may have been modified", detail: "Changes that contradict the clauses mean they are no longer standard contractual clauses and may need authority approval. Additional clauses must not contradict them.", severity: "medium" });
			if (!a.tiaSources) factors.push({ title: "Sources not recorded", detail: "Record the sources used in Step 3 so the assessment can be checked and updated.", severity: "low" });
		}

		if (a.tiaImporterGdpr === "Yes" && tiaNeedsClauses(a)) factors.push({ title: "Importer subject to the GDPR", detail: "The Commission states that the 2021 standard contractual clauses do not work for importers whose processing is already subject to the GDPR under Article 3(2). Check whether clauses designed for that case have been adopted, and record the approach taken in the meantime.", severity: "medium" });
		else if (a.tiaImporterGdpr === "Not sure" && tiaNeedsClauses(a)) factors.push({ title: "Importer's GDPR status unknown", detail: "Whether the importer is itself subject to the GDPR under Article 3(2) affects which clauses fit. Settle it before signing.", severity: "low" });
		var expectedModule = tiaModuleFor(a);
		if (a.tiaSccModule && expectedModule && a.tiaSccModule !== expectedModule) factors.push({ title: "Module may not match the roles", detail: "For a " + a.tiaExporterRole.toLowerCase() + " exporting to a " + a.tiaImporterRole.toLowerCase() + ", the expected module is " + expectedModule + ".", severity: "medium" });
		var contract = tiaContractAction(a, outcome);
		if (contract) factors.unshift({ title: "Contract action: " + contract.short, detail: contract.detail, severity: contract.severity });
		if (a.tiaOnward === "Yes") factors.push({ title: "Onward transfers", detail: "Each onward transfer needs the same level of protection. Cover them in this assessment or a separate one.", severity: "medium" });
		if (a.tiaMinimised === "No") factors.push({ title: "Data not minimised", detail: "Limit the data to what the importer needs before any other measure is considered.", severity: "medium" });
		if (a.tiaProcedure === "No") factors.push({ title: "Procedural steps open", detail: "Complete Step 5 before the transfer starts.", severity: "medium" });
		if (!a.tiaReviewDate) factors.push({ title: "No re-evaluation date", detail: "Set a date to re-evaluate (Step 6).", severity: "low" });
		if (a.tiaMonitoring === "No") factors.push({ title: "No one monitors developments", detail: "Assign responsibility for watching legal changes in the destination and changes at the importer.", severity: "low" });

		return {
			badgeLevel: level,
			badgeText: outcome,
			verdictDetail: !tool ? "No transfer tool selected yet." : full ? "Transfer tool: " + (tool || "not selected") + ". Steps 3 and 4 were assessed." : "Transfer tool: " + tool + ". Steps 3 and 4 do not apply.",
			stats: [
				["Outcome", outcome, "EDPB Recommendations 01/2020"],
				["Transfer tool", tool ? tool.replace(/ \(.*\)$/, "") : "None", full ? "Article 46 or 49" : "Article 45"],
				["Technical measures", String(tech.length), full ? "in place" : "not needed"],
				["Destinations", String((a.tiaCountries || []).length), "countries or regions"],
				["Contract action", contract ? contract.short : "Not applicable", contract ? "for this importer" : "transfer tool is not contractual"]
			],
			tables: [],
			factors: factors,
			help: "This follows the six steps of EDPB Recommendations 01/2020 and is decision support, not legal advice. For transfers from the United Kingdom, the ICO's own transfer risk assessment approach applies alongside the IDTA or the Addendum. Run across a transfer inventory, the contract action sorts importers into the usual work queues: no action, new agreement, amendment, either with supplementary measures, controller clauses, or a full assessment first.",
			historyLabel: outcome,
			level: level
		};
	}

	// One renderer for the three modules above, so none of the six existing
	// result renderers is touched.
	function renderAddedResult(r) {
		root.appendChild(el("div", { class: "paa-result-head" }, [
			el("span", { class: "paa-badge " + badgeClass(r.badgeLevel) }, [r.badgeText])
		]));
		if (r.verdictDetail) root.appendChild(el("p", { class: "paa-hero-meaning" }, [r.verdictDetail]));
		if (r.stats.length) {
			root.appendChild(el("div", { class: "paa-stats" }, r.stats.map(function (s) { return statTile(s[0], s[1], s[2]); })));
		}
		root.appendChild(el("div", { class: "paa-result-item" }, [
			el("h4", {}, ["Findings & recommendations"]),
			renderFactors(r.factors)
		]));
		r.tables.forEach(function (t) {
			var tbl = el("table", { class: "paa-table" });
			t.rows.forEach(function (row) {
				tbl.appendChild(el("tr", {}, row.map(function (c) { return el("td", {}, [c]); })));
			});
			root.appendChild(el("div", { class: "paa-result-item" }, [el("h4", {}, [t.title]), tbl]));
		});
		if (r.help) root.appendChild(el("p", { class: "paa-help" }, [r.help]));
	}

	/* Article 27(4): a FRIA may cross-refer to or incorporate a DPIA for the same processing. When a
	 * DPIA is saved on this device, offer to start the FRIA from it. Returns
	 * false when there is nothing to offer, so the caller starts as usual. */
	function friaSeedFromDpia(entry) {
		var d = entry.answers || {};
		return {
			name: d.name || "",
			description: d.description || "",
			harmsDescription: d.harmsDetail || "",
			friaDpia: "Yes",
			friaDpiaNote: "DPIA \"" + (entry.name || "(untitled)") + "\", saved " + new Date(entry.date).toLocaleDateString()
		};
	}

	function renderFriaSeedChooser() {
		var dpias = history().filter(function (h) { return h.moduleId === "dpia"; });
		if (!dpias.length) return false;
		root.innerHTML = "";
		root.className = "";
		root.appendChild(el("h3", {}, [MODULES.fria.label]));
		root.appendChild(el("p", {}, ["A DPIA is saved on this device. Under Article 27(4) the FRIA can cross-refer to or incorporate relevant parts of the DPIA for the same processing, so you can start from it: the name, description and harms carry over, and the DPIA is recorded as done."]));
		var table = el("table", { class: "paa-table" });
		dpias.forEach(function (h) {
			var b = el("button", { type: "button", class: "button alt small" }, ["Start from this DPIA"]);
			b.addEventListener("click", function () { startModule("fria", friaSeedFromDpia(h)); });
			table.appendChild(el("tr", {}, [
				el("td", {}, [h.name || "(untitled)"]),
				el("td", {}, [new Date(h.date).toLocaleDateString()]),
				el("td", {}, [b])
			]));
		});
		root.appendChild(table);
		var nav = el("div", { class: "paa-nav actions" });
		var blank = el("button", { type: "button", class: "button" }, ["Start a blank FRIA"]);
		blank.addEventListener("click", function () { startModule("fria", {}); });
		var back = el("button", { type: "button", class: "button alt" }, ["Back to overview"]);
		back.addEventListener("click", goLanding);
		nav.appendChild(blank);
		nav.appendChild(back);
		root.appendChild(nav);
		scrollToTool();
		return true;
	}

	var ADDED_MODULE_IDS = ["fria", "tia", "genai"];

	/* =================================================================
	 *  ADDED 2026-10-03 (tool change log TC-08): AI ASSESSMENT PATHWAY.
	 *  One entry point for assessing an AI system. A shared intake runs
	 *  once, a scored impact level (I to IV) sets how deep each part goes,
	 *  and trigger answers open only the modules that apply. Questions are
	 *  reused by id from the AI Risk, Generative AI and FRIA tools, so the
	 *  answers carry into the FRIA and DPIA handovers. Nothing above this
	 *  block is changed; it reads the shared vocabularies and the step and
	 *  check arrays of the other tools and edits none of them.
	 * ================================================================= */

	var NIST_AI_RMF_URL = "https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf";
	var ISO_42001_URL = "https://www.iso.org/standard/42001";
	var ISO_42005_URL = "https://www.iso.org/standard/42005";
	var SG_GENAI_URL = "https://aiverifyfoundation.sg/resources/mgf-gen-ai/";
	var CANADA_AIA_URL = "https://www.canada.ca/en/government/system/digital-government/digital-government-innovations/responsible-use-ai/algorithmic-impact-assessment.html";

	/* ---------------- Mapping layer ----------------
	 * Each question the pathway asks (or derives) is mapped to NIST AI RMF 1.0
	 * subcategories, ISO/IEC 42001 clauses and Annex A controls (numbers and
	 * titles only), and the nine dimensions of the Singapore Model AI
	 * Governance Framework for Generative AI. NIST AI 600-1 and OWASP come from
	 * GAI_CHECKS, unchanged. The mapping is this tool's own. A row that no
	 * answered question touches is "Not assessed", never a pass. */

	var SG_DIMENSIONS = [
		"Accountability",
		"Data",
		"Trusted Development and Deployment",
		"Incident Reporting",
		"Testing and Assurance",
		"Security",
		"Content Provenance",
		"Safety and Alignment R&D",
		"AI for Public Good"
	];

	// Generated from ai-crosswalk-build/nist_ai_rmf.json and iso42001.json by
	// Claude outputs/ai-pathway-build/build_aipath.py: only the ids mapped below.
	var AIPATH_NIST_TEXT = {
		"GOVERN 1.1": "Legal and regulatory requirements involving AI are understood, managed, and documented.",
		"GOVERN 1.5": "Ongoing monitoring and periodic review of the risk management process and its outcomes are planned and organizational roles and responsibilities clearly defined, including determining the frequency of periodic review.",
		"GOVERN 1.6": "Mechanisms are in place to inventory AI systems and are resourced according to organizational risk priorities.",
		"GOVERN 2.1": "Roles and responsibilities and lines of communication related to mapping, measuring, and managing AI risks are documented and are clear to individuals and teams throughout the organization.",
		"GOVERN 2.2": "The organization's personnel and partners receive AI risk management training to enable them to perform their duties and responsibilities consistent with related policies, procedures, and agreements.",
		"GOVERN 2.3": "Executive leadership of the organization takes responsibility for decisions about risks associated with AI system development and deployment.",
		"GOVERN 3.2": "Policies and procedures are in place to define and differentiate roles and responsibilities for human-AI configurations and oversight of AI systems.",
		"GOVERN 4.2": "Organizational teams document the risks and potential impacts of the AI technology they design, develop, deploy, evaluate, and use, and they communicate about the impacts more broadly.",
		"GOVERN 5.1": "Organizational policies and practices are in place to collect, consider, prioritize, and integrate feedback from those external to the team that developed or deployed the AI system regarding the potential individual and societal impacts related to AI risks.",
		"GOVERN 6.1": "Policies and procedures are in place that address AI risks associated with third-party entities, including risks of infringement of a third-party's intellectual property or other rights.",
		"MANAGE 1.1": "A determination is made as to whether the AI system achieves its intended purposes and stated objectives and whether its development or deployment should proceed.",
		"MANAGE 1.3": "Responses to the AI risks deemed high priority, as identified by the MAP function, are developed, planned, and documented. Risk response options can include mitigating, transferring, avoiding, or accepting.",
		"MANAGE 1.4": "Negative residual risks (defined as the sum of all unmitigated risks) to both downstream acquirers of AI systems and end users are documented.",
		"MANAGE 2.3": "Procedures are followed to respond to and recover from a previously unknown risk when it is identified.",
		"MANAGE 2.4": "Mechanisms are in place and applied, and responsibilities are assigned and understood, to supersede, disengage, or deactivate AI systems that demonstrate performance or outcomes inconsistent with intended use.",
		"MANAGE 3.2": "Pre-trained models which are used for development are monitored as part of AI system regular monitoring and maintenance.",
		"MANAGE 4.1": "Post-deployment AI system monitoring plans are implemented, including mechanisms for capturing and evaluating input from users and other relevant AI actors, appeal and override, decommissioning, incident response, recovery, and change management.",
		"MANAGE 4.2": "Measurable activities for continual improvements are integrated into AI system updates and include regular engagement with interested parties, including relevant AI actors.",
		"MANAGE 4.3": "Incidents and errors are communicated to relevant AI actors, including affected communities. Processes for tracking, responding to, and recovering from incidents and errors are followed and documented.",
		"MAP 1.1": "Intended purposes, potentially beneficial uses, context-specific laws, norms and expectations, and prospective settings in which the AI system will be deployed are understood and documented. Considerations include: the specific set or types of users along with their expectations; potential positive and negative impacts of system uses to individuals, communities, organizations, society, and the planet; assumptions and related limitations about AI system purposes, uses, and risks across the development or product AI lifecycle; and related TEVV and system metrics.",
		"MAP 2.1": "The specific tasks and methods used to implement the tasks that the AI system will support are defined (e.g., classifiers, generative models, recommenders).",
		"MAP 2.2": "Information about the AI system's knowledge limits and how system output may be utilized and overseen by humans is documented. Documentation provides sufficient information to assist relevant AI actors when making decisions and taking subsequent actions.",
		"MAP 2.3": "Scientific integrity and TEVV considerations are identified and documented, including those related to experimental design, data collection and selection (e.g., availability, representativeness, suitability), system trustworthiness, and construct validation.",
		"MAP 3.2": "Potential costs, including non-monetary costs, which result from expected or realized AI errors or system functionality and trustworthiness – as connected to organizational risk tolerance – are examined and documented.",
		"MAP 3.3": "Targeted application scope is specified and documented based on the system's capability, established context, and AI system categorization.",
		"MAP 3.4": "Processes for operator and practitioner proficiency with AI system performance and trustworthiness – and relevant technical standards and certifications – are defined, assessed, and documented.",
		"MAP 3.5": "Processes for human oversight are defined, assessed, and documented in accordance with organizational policies from the GOVERN function.",
		"MAP 4.1": "Approaches for mapping AI technology and legal risks of its components – including the use of third-party data or software – are in place, followed, and documented, as are risks of infringement of a third party's intellectual property or other rights.",
		"MAP 4.2": "Internal risk controls for components of the AI system, including third-party AI technologies, are identified and documented.",
		"MAP 5.1": "Likelihood and magnitude of each identified impact (both potentially beneficial and harmful) based on expected use, past uses of AI systems in similar contexts, public incident reports, feedback from those external to the team that developed or deployed the AI system, or other data are identified and documented.",
		"MEASURE 1.3": "Internal experts who did not serve as front-line developers for the system and/or independent assessors are involved in regular assessments and updates. Domain experts, users, AI actors external to the team that developed or deployed the AI system, and affected communities are consulted in support of assessments as necessary per organizational risk tolerance.",
		"MEASURE 2.10": "Privacy risk of the AI system – as identified in the MAP function – is examined and documented.",
		"MEASURE 2.11": "Fairness and bias – as identified in the MAP function – are evaluated and results are documented.",
		"MEASURE 2.12": "Environmental impact and sustainability of AI model training and management activities – as identified in the MAP function – are assessed and documented.",
		"MEASURE 2.4": "The functionality and behavior of the AI system and its components – as identified in the MAP function – are monitored when in production.",
		"MEASURE 2.5": "The AI system to be deployed is demonstrated to be valid and reliable. Limitations of the generalizability beyond the conditions under which the technology was developed are documented.",
		"MEASURE 2.6": "The AI system is evaluated regularly for safety risks – as identified in the MAP function. The AI system to be deployed is demonstrated to be safe, its residual negative risk does not exceed the risk tolerance, and it can fail safely, particularly if made to operate beyond its knowledge limits. Safety metrics reflect system reliability and robustness, real-time monitoring, and response times for AI system failures.",
		"MEASURE 2.7": "AI system security and resilience – as identified in the MAP function – are evaluated and documented.",
		"MEASURE 2.8": "Risks associated with transparency and accountability – as identified in the MAP function – are examined and documented.",
		"MEASURE 2.9": "The AI model is explained, validated, and documented, and AI system output is interpreted within its context – as identified in the MAP function – to inform responsible use and governance.",
		"MEASURE 3.1": "Approaches, personnel, and documentation are in place to regularly identify and track existing, unanticipated, and emergent AI risks based on factors such as intended and actual performance in deployed contexts.",
		"MEASURE 3.3": "Feedback processes for end users and impacted communities to report problems and appeal system outcomes are established and integrated into AI system evaluation metrics."
	};
	var AIPATH_ISO_TITLES = {
		"4.1": "Understanding the organization and its context",
		"5.3": "Roles, responsibilities and authorities",
		"6.1.2": "AI risk assessment",
		"6.1.3": "AI risk treatment",
		"6.1.4": "AI system impact assessment",
		"6.3": "Planning of changes",
		"7.2": "Competence",
		"7.3": "Awareness",
		"7.4": "Communication",
		"7.5": "Documented information",
		"8.2": "AI risk assessment",
		"8.3": "AI risk treatment",
		"8.4": "AI system impact assessment",
		"9.1": "Monitoring, measurement, analysis and evaluation",
		"A.10.2": "Allocating responsibilities",
		"A.10.3": "Suppliers",
		"A.3.2": "AI roles and responsibilities",
		"A.4.6": "Human resources",
		"A.5.2": "AI system impact assessment process",
		"A.5.4": "Assessing AI system impact on individuals or groups of individuals",
		"A.5.5": "Assessing societal impacts of AI systems",
		"A.6.2.4": "AI system verification and validation",
		"A.6.2.5": "AI system deployment",
		"A.6.2.6": "AI system operation and monitoring",
		"A.6.2.7": "AI system technical documentation",
		"A.6.2.8": "AI system recording of event logs",
		"A.7.2": "Data for development and enhancement of AI system",
		"A.7.3": "Acquisition of data",
		"A.7.4": "Quality of data for AI systems",
		"A.7.5": "Data provenance",
		"A.8.2": "System documentation and information for users",
		"A.8.4": "Communication of incidents",
		"A.8.5": "Information for interested parties",
		"A.9.2": "Processes for responsible use of AI systems",
		"A.9.4": "Intended use of the AI system"
	};

	// id: [NIST AI RMF subcategories], [ISO/IEC 42001 clauses and controls], [Singapore dimension indexes]
	var AIPATH_FRAMEWORK_MAP = {
		// Intake
		description: [["MAP 1.1", "MAP 2.1"], ["A.9.4"], []],
		lifecycle: [["GOVERN 1.6"], ["A.6.2.5"], []],
		provider: [["GOVERN 6.1", "MAP 4.1"], ["A.10.3"], [0]],
		annexIIIArea: [["GOVERN 1.1", "MAP 1.1", "MAP 3.3"], ["4.1"], []],
		affectedCategories: [["MAP 1.1", "MAP 5.1"], ["A.5.4"], []],
		friaVulnerable: [["MAP 5.1"], ["A.5.4"], []],
		affectedScale: [["MAP 5.1"], ["6.1.4"], []],
		aipDecisionEffect: [["MAP 3.3", "MAP 5.1"], ["6.1.4"], []],
		aipReversibility: [["MAP 5.1"], ["6.1.4"], []],
		gaiUsers: [["MAP 1.1"], ["A.9.4"], []],
		gaiPromptData: [["MEASURE 2.10"], ["A.7.2"], [1]],
		autonomyLevel: [["GOVERN 3.2", "MAP 3.5"], ["A.9.2"], []],
		oversightMode: [["GOVERN 3.2", "MAP 3.5"], ["A.9.2"], [0]],
		// Triggers
		aipGenerates: [["MAP 2.1"], [], []],
		aipFoundationModel: [["MAP 2.1", "MAP 4.1"], [], []],
		aipFreePrompts: [["MAP 2.1"], [], []],
		aipEu: [["GOVERN 1.1"], ["4.1"], []],
		// Core
		loggingInPlace: [["MEASURE 2.4", "MANAGE 4.1"], ["A.6.2.8"], [0]],
		multiAgent: [["MAP 4.1"], ["A.10.3"], []],
		multiAgentDocumented: [["GOVERN 1.6", "MAP 4.1"], ["A.10.3"], [0]],
		broadDataAccess: [["MEASURE 2.7"], [], [5]],
		thirdPartyData: [["GOVERN 6.1", "MAP 4.1"], ["A.7.3", "A.7.5"], [1]],
		gaiProviderUse: [["GOVERN 6.1", "MEASURE 2.10"], ["A.10.3"], [1]],
		businessCriticalData: [["MAP 4.2"], [], [5]],
		competitorExposure: [["MEASURE 2.7"], [], [5]],
		biasEvaluated: [["MEASURE 2.11"], ["A.5.4", "A.7.4"], [4]],
		oversightAssigned: [["GOVERN 2.1", "GOVERN 3.2", "MAP 3.5"], ["A.3.2", "A.9.2"], [0]],
		oversightCompetence: [["GOVERN 2.2", "MAP 3.4"], ["7.2"], [0]],
		automationBias: [["MAP 3.5", "MEASURE 2.9"], ["A.9.2"], []],
		gaiUserGuidance: [["GOVERN 2.2", "MAP 3.4"], ["7.2", "7.3", "A.4.6"], []],
		// Impact
		rightsAtRisk: [["MAP 5.1"], ["A.5.4"], []],
		harmsDescription: [["MAP 3.2", "MAP 5.1"], ["6.1.4", "8.4", "A.5.4"], []],
		providerInfoReviewed: [["GOVERN 6.1", "MAP 2.2"], ["A.8.2"], []],
		friaInherentSeverity: [["MAP 5.1"], ["8.4", "A.5.2"], []],
		friaInherentLikelihood: [["MAP 5.1"], ["8.4", "A.5.2"], []],
		mitigationMeasures: [["MANAGE 1.3"], ["6.1.3", "8.3"], []],
		friaResidualSeverity: [["MANAGE 1.4"], ["8.3"], []],
		friaResidualLikelihood: [["MANAGE 1.4"], ["8.3"], []],
		materialiseMeasures: [["MANAGE 2.3", "MANAGE 4.3"], ["A.8.4"], [3]],
		complaintMechanism: [["GOVERN 5.1", "MEASURE 3.3"], ["A.8.5"], [0]],
		explanationProcess: [["MEASURE 2.8", "MEASURE 2.9"], ["A.8.5"], []],
		aipSocietalImpact: [["MAP 5.1"], ["A.5.5"], [8]],
		// Generative AI (NIST AI 600-1 and OWASP come from GAI_CHECKS)
		gaiPatterns: [["MAP 2.1"], [], []],
		gaiModelSource: [["MAP 4.1"], ["A.10.3"], [0]],
		gaiUntrustedContent: [["MAP 4.1"], [], [5]],
		gaiInjectionTested: [["MEASURE 2.7"], ["A.6.2.4"], [4, 5]],
		gaiSystemPromptSecrets: [["MEASURE 2.7"], [], [5]],
		gaiInputFiltering: [["MANAGE 1.3", "MEASURE 2.7"], [], [5]],
		gaiOutputLeakCheck: [["MEASURE 2.10"], [], [1]],
		gaiRagPermissions: [["MEASURE 2.7", "MEASURE 2.10"], [], [1, 5]],
		gaiEmbeddingStore: [["MEASURE 2.7"], [], [5]],
		gaiIpCheck: [["GOVERN 6.1", "MAP 4.1"], [], [1]],
		gaiOutputHandling: [["MEASURE 2.7"], ["A.6.2.4"], [5]],
		gaiGrounding: [["MEASURE 2.5", "MEASURE 2.9"], [], [2]],
		gaiHumanReview: [["MAP 3.5"], ["A.9.2"], []],
		gaiContentFilters: [["MANAGE 1.3", "MEASURE 2.6"], [], [2]],
		gaiDisclosure: [["MEASURE 2.8"], ["A.8.2"], [6]],
		gaiToolPermissions: [["GOVERN 3.2", "MAP 3.5"], ["A.9.2"], [2]],
		gaiApproval: [["MAP 3.5"], ["A.9.2"], [0]],
		gaiProvenance: [["MANAGE 3.2", "MAP 4.1"], ["A.6.2.7", "A.10.3"], [2]],
		gaiTrainingDataVetted: [["MAP 2.3", "MEASURE 2.7"], ["A.7.4", "A.7.5"], [1]],
		gaiRateLimits: [["MEASURE 2.7"], [], [5]],
		gaiRedTeam: [["MEASURE 1.3", "MEASURE 2.7"], ["A.6.2.4"], [4]],
		gaiThreatModel: [["MAP 4.2", "MEASURE 2.7"], [], [5]],
		gaiBiasEval: [["MEASURE 2.11"], [], [4]],
		gaiMonitoring: [["MANAGE 4.1", "MANAGE 4.3", "MEASURE 2.4"], ["A.6.2.6", "A.8.4"], [3]],
		gaiEnergy: [["MEASURE 2.12"], [], [8]],
		// AI Act module
		aiaRole: [["GOVERN 2.1", "GOVERN 6.1"], ["A.10.2"], [0]],
		deployerType: [["GOVERN 1.1"], [], []],
		intendedPurposeAligned: [["MAP 1.1", "MAP 3.3"], ["A.9.4"], []],
		prohibitedUse: [["GOVERN 1.1", "MANAGE 1.1"], ["4.1", "A.9.4"], []],
		highRiskAnnexI: [["GOVERN 1.1", "MAP 3.3"], ["4.1"], []],
		aiaArt63: [["GOVERN 1.1", "MAP 3.3"], ["4.1"], []],
		aiaProfiling: [["GOVERN 1.1", "MAP 3.3"], ["4.1"], []],
		aiaArt63Documented: [["GOVERN 1.1", "GOVERN 1.6"], ["7.5"], [0]],
		affectedAware: [["GOVERN 5.1", "MEASURE 2.8"], ["A.8.5"], [0]],
		aiaInteracts: [["GOVERN 1.1", "MEASURE 2.8"], ["A.8.2"], []],
		aiaEmotion: [["GOVERN 1.1", "MEASURE 2.8"], ["7.4", "A.8.5"], []],
		aiaDeepfake: [["GOVERN 1.1", "MEASURE 2.8"], ["7.4", "A.8.5"], [6]],
		aiaTransparencyDone: [["MEASURE 2.8"], ["A.8.2", "A.8.5"], [6]],
		aiaGpaiSystemic: [["GOVERN 1.1"], [], []],
		aiaGpaiOpenSource: [["GOVERN 1.1"], [], []],
		aiaGpaiOutsideEu: [["GOVERN 1.1"], [], [0]],
		aiaGpaiRep: [["GOVERN 1.1"], [], [0]],
		aiaGpaiDocs: [["MAP 2.2"], ["A.6.2.7", "A.8.2"], [2]],
		aiaGpaiCopyright: [["GOVERN 6.1"], ["A.7.5"], [1]],
		aiaGpaiSummary: [["MAP 2.2"], ["A.7.5"], [1, 2]],
		aiaGpaiEval: [["MEASURE 1.3", "MEASURE 2.6"], ["A.6.2.4"], [4, 7]],
		aiaGpaiIncidents: [["MANAGE 4.3"], ["A.8.4"], [3]],
		aiaGpaiCyber: [["MEASURE 2.7"], [], [5]],
		// Governance
		aipSystemOwner: [["GOVERN 2.1"], ["5.3", "A.3.2"], [0]],
		aipAssessor: [["GOVERN 2.1", "MEASURE 1.3"], ["6.1.2", "8.2", "A.3.2"], []],
		aipApprover: [["GOVERN 2.3"], ["5.3"], [0]],
		aipDecision: [["MANAGE 1.1"], ["6.1.3", "8.3"], []],
		aipConditions: [["MANAGE 1.3"], ["8.3"], []],
		aipEvidence: [["GOVERN 4.2"], ["7.5"], []],
		aipReviewDate: [["GOVERN 1.5", "MEASURE 3.1"], ["8.2", "9.1"], []],
		aipReassessTriggers: [["GOVERN 1.5", "MANAGE 4.2"], ["6.3", "8.2"], []],
		legalReview: [["GOVERN 1.1"], ["4.1"], []],
		suspensionProcess: [["MANAGE 2.4", "MANAGE 4.3"], ["A.8.4"], [3]]
	};

	function aipathAnswered(v) {
		if (v === undefined || v === null || v === "") return false;
		if (Array.isArray(v)) return v.length > 0;
		return true;
	}

	/* Coverage per framework. `asked` is the set of question ids the pathway
	 * showed (or derived) for this assessment; `qSev` maps a question id to the
	 * worst severity of the findings tied to it. A row is a gap if any mapped
	 * question carries a finding, addressed if at least one mapped question was
	 * answered with none, and not assessed otherwise. */
	function aipathCoverage(d, asked, qSev) {
		var SEV = ["low", "medium", "high"];
		function blank() { return { gap: null, ok: 0 }; }
		var nist = {}, iso = {}, sg = SG_DIMENSIONS.map(blank);
		Object.keys(AIPATH_FRAMEWORK_MAP).forEach(function (q) {
			var m = AIPATH_FRAMEWORK_MAP[q];
			m[0].forEach(function (id) { if (!nist[id]) nist[id] = blank(); });
			m[1].forEach(function (id) { if (!iso[id]) iso[id] = blank(); });
			if (!asked[q] || !aipathAnswered(d[q])) return;
			var sev = qSev[q] || null;
			function mark(s) {
				if (sev) { if (!s.gap || SEV.indexOf(sev) > SEV.indexOf(s.gap)) s.gap = sev; }
				else s.ok++;
			}
			m[0].forEach(function (id) { mark(nist[id]); });
			m[1].forEach(function (id) { mark(iso[id]); });
			m[2].forEach(function (i) { mark(sg[i]); });
		});
		function status(s) { return s.gap ? "Gap (" + s.gap + ")" : (s.ok ? "Addressed" : "Not assessed"); }
		function nistKey(id) {
			var p = id.split(" "), f = ["GOVERN", "MAP", "MEASURE", "MANAGE"].indexOf(p[0]);
			var n = p[1].split(".");
			return f * 10000 + parseInt(n[0], 10) * 100 + parseInt(n[1], 10);
		}
		function isoKey(id) {
			var annex = id.indexOf("A.") === 0 ? 1 : 0;
			var n = id.replace("A.", "").split(".").map(function (x) { return parseInt(x, 10); });
			return annex * 1e6 + n[0] * 1e4 + (n[1] || 0) * 1e2 + (n[2] || 0);
		}
		var nistRows = Object.keys(nist).sort(function (x, y) { return nistKey(x) - nistKey(y); })
			.map(function (id) { return [id, AIPATH_NIST_TEXT[id] || "", status(nist[id])]; });
		var isoRows = Object.keys(iso).sort(function (x, y) { return isoKey(x) - isoKey(y); })
			.map(function (id) { return [id, AIPATH_ISO_TITLES[id] || "", status(iso[id])]; });
		var sgRows = SG_DIMENSIONS.map(function (n, i) { return [n, status(sg[i])]; });
		function count(rows, col) {
			var c = { gap: 0, ok: 0, na: 0 };
			rows.forEach(function (r) { var s = r[col]; if (s.indexOf("Gap") === 0) c.gap++; else if (s === "Addressed") c.ok++; else c.na++; });
			return c;
		}
		return { nist: nistRows, iso: isoRows, sg: sgRows, nistCount: count(nistRows, 2), isoCount: count(isoRows, 2), sgCount: count(sgRows, 1) };
	}

	/* ---------------- Impact level (tier) ----------------
	 * Method after the Government of Canada Algorithmic Impact Assessment: a
	 * raw score from weighted answers, expressed as a share of the maximum and
	 * banded into four levels (I up to 25 percent, II up to 50, III up to 75, IV
	 * above). The factors and weights are this tool's own, and every factor is
	 * read from an intake answer, so the tier needs no extra questions. Unlike
	 * the AIA there is no mitigation deduction: the level is set before the
	 * mitigations are asked, and they show in the residual rating instead. Two
	 * floors: a use in an Annex III area, or a system that makes significant
	 * decisions on its own, is never below level III. */

	var AIP_DECISION_EFFECTS = [
		"No decisions about people",
		"Supports decisions with minor effects on people",
		"Supports decisions with legal or similarly significant effects on people",
		"Makes decisions with legal or similarly significant effects on its own",
		"Not sure"
	];
	var AIP_REVERSIBILITY = [
		"Easily, and quickly",
		"With effort, or after some time",
		"Not, or only with great difficulty",
		"Not applicable: its output has no effect on people",
		"Not sure"
	];
	var AIP_SCALES = ["Fewer than 100", "100 to 10,000", "10,000 to 1 million", "More than 1 million"];
	var AIP_OVERSIGHT_MODES = ["Before every decision takes effect", "On flagged or contested cases only", "After the fact, by sampling", "No human review"];
	var AIP_AUTONOMY = ["None - a human approves every action", "Low-impact actions only", "Broad autonomous action"];
	var AIP_USERS = ["Staff only", "Selected business partners", "The public"];
	var AIP_DATA = GAI_PROMPT_DATA;

	// Annex III areas with the deepest intrusion into liberty, identity or legal status.
	function aipSectorPoints(area) {
		if (!area) return null;
		if (area === "Not an Annex III high-risk system") return 0;
		if (area === "Not sure") return 2;
		if (/^(1\.|6\.|7\.|8\.)/.test(area)) return 4;
		return 3;
	}
	function aipIsAnnexIII(a) {
		var area = a.annexIIIArea || "";
		return !!area && area !== "Not an Annex III high-risk system" && area !== "Not sure";
	}

	var AIPATH_TIER_FACTORS = [
		{ key: "decision", label: "Effect of the output on people", q: "aipDecisionEffect", max: 4,
			points: function (a) { var i = AIP_DECISION_EFFECTS.indexOf(a.aipDecisionEffect); return i < 0 ? null : [0, 1, 3, 4, 3][i]; } },
		{ key: "reversibility", label: "Reversibility of a wrong output", q: "aipReversibility", max: 4,
			points: function (a) { var i = AIP_REVERSIBILITY.indexOf(a.aipReversibility); return i < 0 ? null : [0, 2, 4, 0, 2][i]; } },
		{ key: "scale", label: "Number of people affected each year", q: "affectedScale", max: 3,
			points: function (a) { var i = AIP_SCALES.indexOf(a.affectedScale); return i < 0 ? null : i; } },
		{ key: "vulnerable", label: "People in a vulnerable situation", q: "friaVulnerable", max: 3,
			points: function (a) {
				// Left blank means none, as the question says, so blank is not "missing".
				var v = a.friaVulnerable;
				if (!Array.isArray(v) || !v.length) return 0;
				return v.indexOf("Children") !== -1 ? 3 : 2;
			} },
		{ key: "autonomy", label: "Actions taken without human approval", q: "autonomyLevel", max: 3,
			points: function (a) { var i = AIP_AUTONOMY.indexOf(a.autonomyLevel); return i < 0 ? null : [0, 1, 3][i]; } },
		{ key: "review", label: "When a human acts on an individual case", q: "oversightMode", max: 3,
			points: function (a) { var i = AIP_OVERSIGHT_MODES.indexOf(a.oversightMode); return i < 0 ? null : i; } },
		{ key: "sector", label: "Use area (Annex III)", q: "annexIIIArea", max: 4,
			points: function (a) { return aipSectorPoints(a.annexIIIArea); } },
		{ key: "exposure", label: "Who uses it", q: "gaiUsers", max: 2,
			points: function (a) { var i = AIP_USERS.indexOf(a.gaiUsers); return i < 0 ? null : i; } },
		{ key: "data", label: "Sensitivity of the data", q: "gaiPromptData", max: 3,
			points: function (a) {
				var d = a.gaiPromptData;
				if (!Array.isArray(d) || !d.length) return null;
				if (d.indexOf("Special category data") !== -1) return 3;
				if (d.indexOf("Personal data") !== -1) return 2;
				if (d.indexOf("Confidential business information") !== -1 || d.indexOf("Source code or credentials") !== -1) return 1;
				return 0;
			} }
	];
	var AIPATH_TIER_BANDS = [25, 50, 75]; // upper bounds in percent for levels I, II, III
	var AIPATH_LEVEL_NAMES = ["I", "II", "III", "IV"];
	var AIPATH_LEVEL_TEXT = [
		"Little to no impact: effects on people are brief and easily reversed.",
		"Moderate impact: effects are likely reversible and short-term.",
		"High impact: effects are difficult to reverse and may be ongoing.",
		"Very high impact: effects may be irreversible and lasting."
	];

	function aipathTier(a) {
		var max = 0, raw = 0, missing = [], parts = [];
		AIPATH_TIER_FACTORS.forEach(function (f) {
			max += f.max;
			var p = f.points(a);
			if (p === null) { missing.push(f.label); p = 0; }
			raw += p;
			parts.push({ key: f.key, label: f.label, points: p, max: f.max });
		});
		var pct = Math.round((raw / max) * 100);
		var idx = pct <= AIPATH_TIER_BANDS[0] ? 0 : (pct <= AIPATH_TIER_BANDS[1] ? 1 : (pct <= AIPATH_TIER_BANDS[2] ? 2 : 3));
		var floors = [];
		if (aipIsAnnexIII(a)) floors.push("Use in an Annex III area");
		if (a.aipDecisionEffect === AIP_DECISION_EFFECTS[3]) floors.push("Makes significant decisions on its own");
		var scored = idx;
		if (floors.length && idx < 2) idx = 2;
		return {
			index: idx, level: AIPATH_LEVEL_NAMES[idx], scoredLevel: AIPATH_LEVEL_NAMES[scored],
			raw: raw, max: max, pct: pct, parts: parts, floors: floors, missing: missing,
			full: idx >= 2, text: AIPATH_LEVEL_TEXT[idx]
		};
	}
	// Depth rule used by visibleIf: questions marked III+ show only at levels III and IV.
	function aipFull(a) { return aipathTier(a).full; }

	/* ---------------- Steps ----------------
	 * Reused questions are copied from the other tools' step arrays by id, with
	 * a pathway label where the original wording is specific to that tool. The
	 * originals are never modified. */

	function aipFind(steps, id) {
		for (var i = 0; i < steps.length; i++) {
			for (var j = 0; j < steps[i].questions.length; j++) {
				if (steps[i].questions[j].id === id) return steps[i].questions[j];
			}
		}
		throw new Error("aipath: question not found: " + id);
	}
	function aipReuse(steps, id, over) {
		var src = aipFind(steps, id), copy = {};
		Object.keys(src).forEach(function (k) { copy[k] = src[k]; });
		Object.keys(over || {}).forEach(function (k) { copy[k] = over[k]; });
		return copy;
	}

	function aipGenAiOn(a) { return a.aipGenerates === "Yes" || a.aipFoundationModel === "Yes" || a.aipFreePrompts === "Yes"; }
	function aipEuOn(a) { return a.aipEu === "Yes" || a.aipEu === "Not sure"; }
	function aipDecides(a) { var i = AIP_DECISION_EFFECTS.indexOf(a.aipDecisionEffect); return i > 0; }
	function aipSignificant(a) { var i = AIP_DECISION_EFFECTS.indexOf(a.aipDecisionEffect); return i >= 2; }
	function aipPublic(a) { return a.gaiUsers === "The public" || (a.gaiPatterns || []).indexOf(GAI_PATTERNS[1]) !== -1; }
	function aipChat(a) { var p = a.gaiPatterns || []; return p.indexOf(GAI_PATTERNS[0]) !== -1 || p.indexOf(GAI_PATTERNS[1]) !== -1; }
	function aipPersonal(a) { return gaiPersonalData(a); }
	function aipProhibited(a) { return a.prohibitedUse === "Yes"; }

	var AIA_ROLES = [
		"Provider of the AI system",
		"Deployer",
		"Importer",
		"Distributor",
		"Product manufacturer (the AI system is placed on the market with our product, under our name)",
		"Provider of a general-purpose AI model"
	];
	function aipHasRole(a, i) { return (a.aiaRole || []).indexOf(AIA_ROLES[i]) !== -1; }
	function aipProviderRole(a) { return aipHasRole(a, 0) || aipHasRole(a, 4); }
	function aipDeployer(a) { return aipHasRole(a, 1); }
	function aipGpai(a) { return aipHasRole(a, 5); }

	var AIA_ART63 = [
		"No, none of them applies",
		"It performs a narrow procedural task",
		"It improves the result of a previously completed human activity",
		"It detects decision-making patterns or deviations from earlier patterns, and does not replace or influence the earlier human assessment without proper human review",
		"It performs a preparatory task to an assessment relevant to an Annex III use",
		"Not sure"
	];
	function aipArt63Claimed(a) { var i = AIA_ART63.indexOf(a.aiaArt63); return i >= 1 && i <= 4; }
	function aipArt63Exempt(a) { return aipIsAnnexIII(a) && aipArt63Claimed(a) && a.aiaProfiling === "No"; }
	function aipHighRiskIII(a) { return aipIsAnnexIII(a) && !aipArt63Exempt(a); }
	function aipHighRisk(a) { return aipHighRiskIII(a) || a.highRiskAnnexI === "Yes"; }

	var AIA_GPAI_SYSTEMIC = ["No", "Yes: cumulative training compute above 10^25 FLOP (presumed)", "Yes: designated by the Commission", "Not sure"];
	function aipSystemic(a) { var i = AIA_GPAI_SYSTEMIC.indexOf(a.aiaGpaiSystemic); return i >= 1; }
	function aipOpenSource(a) { return a.aiaGpaiOpenSource === "Yes"; }
	var AIA_DEEPFAKE = ["No", "Deep fakes", "Text published to inform the public on matters of public interest", "Both"];
	function aipInteracts(a) { return a.aiaInteracts === "Yes" || aipChat(a); }
	function aipTransparencyApplies(a) {
		return aipInteracts(a) || a.aipGenerates === "Yes" || a.aiaEmotion === "Yes" || (!!a.aiaDeepfake && a.aiaDeepfake !== "No");
	}
	function aipGenAiDepth(a) { return aipFull(a) || aipPublic(a); }

	var AIP_YPN = ["Yes", "Partially", "No"];
	var AIP_DECISIONS = ["Approve", "Approve with conditions", "Reject", "Not yet decided"];
	var AIP_REASSESS = [
		"A new model, or a new version of the model",
		"A new purpose, or new groups of users or affected people",
		"A new data source, or a change to the training data",
		"Use in a new country or jurisdiction",
		"An incident, a complaint or a near miss",
		"Performance or accuracy drifting from what was measured",
		"A change in the law or in regulatory guidance"
	];

	var AIP_GROUP_LABEL = { intake: "Intake", triggers: "Triggers", core: "Core", impact: "Impact", genai: "GenAI", aiact: "AI Act", governance: "Governance" };

	var AIP_INTAKE_STEPS = [
		{
			key: "aip-system", group: "intake",
			title: "The system and its use",
			intro: "One intake for the whole pathway. Every question below is asked once; the later steps read these answers, and the impact level (I to IV) is worked out from them.",
			questions: [
				aipReuse(AI_STEPS, "name", { label: "AI system or use case name" }),
				aipReuse(AI_STEPS, "description", { label: "What it does: its purpose, the decision or task it supports, who uses it and where" }),
				aipReuse(AI_STEPS, "lifecycle"),
				aipReuse(FRIA_STEPS, "provider", { label: "Vendor and model: who provides the system or the model it runs on, and which version or release is assessed" }),
				aipReuse(FRIA_STEPS, "firstUseDate", { label: "Date of first use (planned or actual)" }),
				aipReuse(FRIA_STEPS, "annexIIIArea", { label: "Use area: does the intended purpose fall in one of the high-risk areas of Annex III of the EU AI Act? Answer this even outside the EU; the area also sets the sector factor of the impact level." })
			]
		},
		{
			key: "aip-people", group: "intake",
			title: "People and data",
			questions: [
				aipReuse(FRIA_STEPS, "affectedCategories", { label: "Who is affected by the system's output?" }),
				aipReuse(FRIA_STEPS, "friaVulnerable"),
				aipReuse(FRIA_STEPS, "affectedScale"),
				{ id: "aipDecisionEffect", type: "select", label: "Does the output make or support decisions about people?", options: AIP_DECISION_EFFECTS },
				{ id: "aipReversibility", type: "select", label: "If an output is wrong, can its effect on a person be reversed?", options: AIP_REVERSIBILITY },
				aipReuse(GAI_STEPS, "gaiUsers"),
				aipReuse(GAI_STEPS, "gaiPromptData", { label: "What data does the system take in, retrieve or produce?" })
			]
		},
		{
			key: "aip-control", group: "intake",
			title: "Autonomy and human review",
			questions: [
				aipReuse(AI_STEPS, "autonomyLevel"),
				aipReuse(FRIA_STEPS, "oversightMode", { label: "When does a human act on an individual case or output before it takes effect?" })
			]
		}
	];

	var AIP_TRIGGER_STEP = {
		key: "aip-triggers", group: "triggers",
		title: "What applies",
		intro: "These answers open the modules that apply. The generative AI module opens if any of the first three is Yes; the AI Act module opens if the fourth is Yes or Not sure. Two more triggers come from the intake without a question: personal data (from the data question) opens the DPIA handover, and output that reaches people without review (from the review question) raises the findings on oversight.",
		questions: [
			{ id: "aipGenerates", type: "yesno", label: "Does it generate text, images, audio, video or code?" },
			{ id: "aipFoundationModel", type: "yesno", label: "Is it built on, or does it call, a foundation or general-purpose model?" },
			{ id: "aipFreePrompts", type: "yesno", label: "Can users give it free-form prompts?" },
			{ id: "aipEu", type: "select", label: "Is it placed on the EU market or put into service in the EU, used in the EU, or is its output used in the EU (EU AI Act Article 2(1))?", options: ["Yes", "No", "Not sure"] }
		]
	};

	var AIP_CORE_STEPS = [
		{
			key: "aip-core-oversight", group: "core",
			title: "Core: oversight, fairness and logging",
			intro: "Questions every AI system answers. Some show only at impact levels III and IV; the level is worked out from the intake and shown with the result.",
			questions: [
				aipReuse(FRIA_STEPS, "oversightAssigned", { label: "Are named people or roles assigned to oversee the system and its output?" }),
				aipReuse(FRIA_STEPS, "oversightCompetence", { visibleIf: function (a) { return a.oversightAssigned === "Yes"; } }),
				aipReuse(FRIA_STEPS, "automationBias", { visibleIf: function (a) { return aipDecides(a) && aipFull(a); } }),
				aipReuse(GAI_STEPS, "gaiUserGuidance", { label: "Are the people who use or oversee the system trained on its limits, so they do not over-rely on it? (This is also the AI literacy measure of EU AI Act Article 4.)" }),
				aipReuse(FRIA_STEPS, "biasEvaluated", { label: "Has the output been checked for different error rates or outcomes across groups of the people it affects?", visibleIf: aipDecides }),
				aipReuse(AI_STEPS, "loggingInPlace", { label: "Are the system's actions and data access logged, auditable and attributable to a responsible owner?" })
			]
		},
		{
			key: "aip-core-data", group: "core",
			title: "Core: data, access and third parties",
			questions: [
				aipReuse(AI_STEPS, "thirdPartyData"),
				aipReuse(GAI_STEPS, "gaiProviderUse", { label: "Can the provider of the system or model retain your inputs or use them for training?" }),
				aipReuse(AI_STEPS, "broadDataAccess"),
				aipReuse(AI_STEPS, "multiAgent"),
				aipReuse(AI_STEPS, "multiAgentDocumented"),
				aipReuse(AI_STEPS, "businessCriticalData", { visibleIf: aipFull }),
				aipReuse(AI_STEPS, "competitorExposure", { visibleIf: aipFull })
			]
		}
	];

	var AIP_IMPACT_STEP = {
		key: "aip-impact", group: "impact",
		title: "Impact on people",
		intro: "The effects of the system on the people and groups it reaches, rated before and after the measures, on the same severity and likelihood matrix as the Full DPIA and the FRIA. Short at levels I and II, full at III and IV. The method follows ISO/IEC 42005:2025 (AI system impact assessment). These answers use the FRIA's own questions, so they carry into a FRIA if you start one from the result.",
		sources: [{ label: "ISO/IEC 42005:2025 (method guidance)", url: ISO_42005_URL }, { label: "EU AI Act, Article 27", url: AIA_ART27_URL }],
		questions: [
			aipReuse(FRIA_STEPS, "harmsDescription", { label: "Describe the specific harms: what could go wrong, for whom, and how it would show up (a wrong answer relied on, a biased score, an intrusive inference, an unsafe action)" }),
			aipReuse(FRIA_STEPS, "rightsAtRisk", { visibleIf: aipFull }),
			{ id: "aipSocietalImpact", type: "textarea", label: "Effects beyond individuals: on groups, communities, society or the environment", visibleIf: aipFull },
			aipReuse(FRIA_STEPS, "providerInfoReviewed", { label: "Have the provider's instructions, documentation or model card been reviewed, including known limitations, accuracy levels and foreseeable misuse?", visibleIf: aipFull }),
			aipReuse(FRIA_STEPS, "friaInherentSeverity", { label: "Inherent severity: how serious would the worst credible harm be, before any measures?" }),
			aipReuse(FRIA_STEPS, "friaInherentLikelihood", { label: "Inherent likelihood: how likely is it, before any measures?" }),
			aipReuse(FRIA_STEPS, "mitigationMeasures"),
			aipReuse(FRIA_STEPS, "materialiseMeasures", { visibleIf: aipFull }),
			aipReuse(FRIA_STEPS, "complaintMechanism", { visibleIf: function (a) { return aipFull(a) && aipDecides(a); } }),
			aipReuse(FRIA_STEPS, "explanationProcess", { label: "Can you give an affected person a clear explanation of the role the system played in a decision about them?", visibleIf: function (a) { return aipFull(a) && aipDecides(a); } }),
			aipReuse(FRIA_STEPS, "friaResidualSeverity"),
			aipReuse(FRIA_STEPS, "friaResidualLikelihood")
		]
	};

	// GenAI module: the Generative AI tool's steps without what the pathway has
	// already asked. Five questions follow the depth rule, except for systems
	// the public uses, where they always show.
	var AIP_GENAI_SKIP = { name: 1, description: 1, gaiUsers: 1, gaiPromptData: 1, gaiProviderUse: 1, gaiHumanReview: 1, gaiUserGuidance: 1 };
	var AIP_GENAI_DEPTH = { gaiInputFiltering: 1, gaiEmbeddingStore: 1, gaiRateLimits: 1, gaiThreatModel: 1, gaiEnergy: 1 };
	var AIP_GENAI_STEPS = GAI_STEPS.map(function (s) {
		var copy = {
			key: "aip-gai-" + s.key, group: "genai",
			title: "Generative AI: " + (s.key === "profile" ? "patterns and model" : s.title.charAt(0).toLowerCase() + s.title.slice(1)),
			visibleIf: aipGenAiOn,
			questions: []
		};
		if (s.key === "profile") {
			copy.intro = "Opened because the system generates content, runs on a foundation model or takes free-form prompts. Risks specific to generative models, mapped to the twelve risks of NIST AI 600-1 and the OWASP Top 10 for LLM Applications. Questions the intake or the core steps already asked are not repeated.";
			copy.sources = s.sources;
		} else if (s.intro) {
			copy.intro = s.intro;
		}
		s.questions.forEach(function (q) {
			if (AIP_GENAI_SKIP[q.id]) return;
			var over = {};
			if (AIP_GENAI_DEPTH[q.id]) {
				over.visibleIf = q.visibleIf
					? (function (orig) { return function (a) { return orig(a) && aipGenAiDepth(a); }; })(q.visibleIf)
					: aipGenAiDepth;
			}
			if (q.id === "gaiDisclosure") {
				over.visibleIf = function (a) { return !aipEuOn(a); };
				over.label = "Are people told when they interact with AI, and is synthetic content marked as such?";
			}
			copy.questions.push(aipReuse(GAI_STEPS, q.id, over));
		});
		return copy;
	});

	var AIP_AIACT_STEPS = [
		{
			key: "aip-aia-role", group: "aiact",
			title: "EU AI Act: role and prohibited practices",
			visibleIf: aipEuOn,
			intro: "Opened because the system is placed on the EU market, used in the EU, or its output is used there (Article 2(1)). A provider develops an AI system or model, or has it developed, and places it on the market or puts it into service under its own name; a deployer uses it under its authority (Article 3). One organisation can hold several roles. Article 2 also excludes some uses: military, defence and national security, scientific research, testing before placing on the market, purely personal use, and free and open-source systems unless they are high-risk or caught by Article 5 or 50.",
			sources: [{ label: "AI Act Digest, Article 2", url: "ai-act-digest.html#art-2" }, { label: "AI Act Digest, Article 5", url: "ai-act-digest.html#art-5" }],
			questions: [
				{ id: "aiaRole", type: "multiselect", label: "What is your role for this system?", options: AIA_ROLES },
				aipReuse(FRIA_STEPS, "deployerType", { visibleIf: aipDeployer }),
				aipReuse(FRIA_STEPS, "intendedPurposeAligned", { visibleIf: aipDeployer }),
				aipReuse(AI_STEPS, "prohibitedUse")
			]
		},
		{
			key: "aip-aia-highrisk", group: "aiact",
			title: "EU AI Act: high-risk classification",
			visibleIf: function (a) { return aipEuOn(a) && !aipProhibited(a); },
			intro: "Two routes to high risk (Article 6): a product, or a safety component of a product, under the Annex I legislation that requires third-party conformity assessment; and the Annex III uses, which the intake already asked about. An Annex III system is not high-risk where one of the four conditions of Article 6(3) applies, unless it profiles natural persons, in which case it always is. High-risk rules apply from 2 December 2027 (Annex III) and 2 August 2028 (Annex I), under Regulation (EU) 2026/1744.",
			sources: [{ label: "AI Act Digest, Article 6", url: "ai-act-digest.html#art-6" }],
			questions: [
				aipReuse(AI_STEPS, "highRiskAnnexI"),
				{ id: "aiaArt63", type: "select", label: "Does one of the Article 6(3) conditions apply, so that the system does not pose a significant risk of harm?", options: AIA_ART63, visibleIf: aipIsAnnexIII },
				{ id: "aiaProfiling", type: "yesno", label: "Does the system profile natural persons?", visibleIf: function (a) { return aipIsAnnexIII(a) && aipArt63Claimed(a); } },
				{ id: "aiaArt63Documented", type: "yesno", label: "Is the Article 6(3) assessment documented before the system is placed on the market, and the system registered under Article 49(2)?", visibleIf: function (a) { return aipArt63Exempt(a) && aipProviderRole(a); } },
				aipReuse(FRIA_STEPS, "affectedAware", { visibleIf: function (a) { return aipDeployer(a) && aipHighRiskIII(a) && aipDecides(a); } })
			]
		},
		{
			key: "aip-aia-gpai", group: "aiact",
			title: "EU AI Act: general-purpose AI model",
			visibleIf: function (a) { return aipEuOn(a) && !aipProhibited(a) && aipGpai(a); },
			intro: "Duties of providers of general-purpose AI models (Articles 51 to 55), applying since 2 August 2025; models already on the market before then comply by 2 August 2027 (Article 111(3)). A model is presumed to have systemic risk above 10^25 floating point operations of cumulative training compute, or the Commission designates it (Article 51).",
			sources: [{ label: "AI Act Digest, Article 53", url: "ai-act-digest.html#art-53" }, { label: "AI Act Digest, Article 55", url: "ai-act-digest.html#art-55" }],
			questions: [
				{ id: "aiaGpaiSystemic", type: "select", label: "Does the model have systemic risk?", options: AIA_GPAI_SYSTEMIC },
				{ id: "aiaGpaiOpenSource", type: "yesno", label: "Is it released under a free and open-source licence, with its weights, architecture and usage information public (Article 53(2))?" },
				{ id: "aiaGpaiOutsideEu", type: "yesno", label: "Is the model provider established outside the EU?" },
				{ id: "aiaGpaiDocs", type: "select", label: "Is the Annex XI technical documentation kept, and the Annex XII information available to downstream providers (Article 53(1)(a) and (b))?", options: AIP_YPN,
					visibleIf: function (a) { return !aipOpenSource(a) || aipSystemic(a); } },
				{ id: "aiaGpaiCopyright", type: "select", label: "Is there a policy to comply with EU copyright law, including rights reservations under Article 4(3) of Directive (EU) 2019/790 (Article 53(1)(c))?", options: AIP_YPN },
				{ id: "aiaGpaiSummary", type: "select", label: "Is a sufficiently detailed summary of the training content published, on the AI Office template (Article 53(1)(d))?", options: AIP_YPN },
				{ id: "aiaGpaiRep", type: "yesno", label: "Is an authorised representative established in the Union appointed by written mandate (Article 54)?",
					visibleIf: function (a) { return a.aiaGpaiOutsideEu === "Yes" && (!aipOpenSource(a) || aipSystemic(a)); } },
				{ id: "aiaGpaiEval", type: "select", label: "Systemic risk: is the model evaluated with standardised protocols, including adversarial testing, and are systemic risks assessed and mitigated (Article 55(1)(a) and (b))?", options: AIP_YPN, visibleIf: aipSystemic },
				{ id: "aiaGpaiIncidents", type: "select", label: "Systemic risk: are serious incidents tracked, documented and reported to the AI Office without undue delay (Article 55(1)(c))?", options: AIP_YPN, visibleIf: aipSystemic },
				{ id: "aiaGpaiCyber", type: "select", label: "Systemic risk: is the model and its physical infrastructure adequately protected (Article 55(1)(d))?", options: AIP_YPN, visibleIf: aipSystemic }
			]
		},
		{
			key: "aip-aia-transparency", group: "aiact",
			title: "EU AI Act: transparency (Article 50)",
			visibleIf: function (a) { return aipEuOn(a) && !aipProhibited(a); },
			intro: "Article 50 applies from 2 August 2026, whatever the risk level. Providers design systems that interact with people so they know it is AI, unless that is obvious, and mark synthetic audio, image, video and text in a machine-readable way (generators already on the market before 2 August 2026 have until 2 December 2026 for the marking, Article 111(4)). Deployers inform people exposed to emotion recognition or biometric categorisation, and disclose deep fakes and AI-generated text published to inform the public on matters of public interest. Whether the system generates content was asked in the triggers.",
			sources: [{ label: "AI Act Digest, Article 50", url: "ai-act-digest.html#art-50" }],
			questions: [
				{ id: "aiaInteracts", type: "yesno", label: "Is it intended to interact directly with people (a chatbot, a voice assistant, an agent that writes to people)?", visibleIf: function (a) { return !aipChat(a); } },
				{ id: "aiaEmotion", type: "yesno", label: "Does it recognise emotions or sort people into categories from biometric data?" },
				{ id: "aiaDeepfake", type: "select", label: "Is it used to produce deep fakes (image, audio or video resembling real people, objects, places or events), or text published to inform the public on matters of public interest?", options: AIA_DEEPFAKE,
					visibleIf: function (a) { return a.aipGenerates === "Yes"; } },
				{ id: "aiaTransparencyDone", type: "select", label: "Are the transparency measures that apply in place: disclosure at the first interaction, machine-readable marking, information to people exposed, deep fake disclosure?", options: AIP_YPN,
					visibleIf: aipTransparencyApplies }
			]
		}
	];

	var AIP_GOVERNANCE_STEP = {
		key: "aip-governance", group: "governance",
		title: "Governance and decision",
		intro: "Who owns the system, who assessed it, who decides, and when it is looked at again. ISO/IEC 42001 asks for the same records (clauses 6.1.2, 6.1.4 and 8.2 to 8.4), as does the NIST AI RMF Govern function; both are voluntary.",
		questions: [
			{ id: "aipSystemOwner", type: "text", label: "System owner (name or role)" },
			{ id: "aipAssessor", type: "text", label: "Assessor (name or role)" },
			{ id: "aipApprover", type: "text", label: "Approver (name or role)" },
			{ id: "aipDecision", type: "select", label: "Decision", options: AIP_DECISIONS },
			{ id: "aipConditions", type: "textarea", label: "Conditions of the approval, each with an owner and a date", visibleIf: function (a) { return a.aipDecision === AIP_DECISIONS[1]; } },
			{ id: "aipEvidence", type: "textarea", label: "Evidence references: test reports, model cards, contracts, earlier assessments", visibleIf: aipFull },
			aipReuse(AI_STEPS, "legalReview"),
			aipReuse(FRIA_STEPS, "suspensionProcess", { label: "Is there a process to suspend use, and to report to the provider and any authority, where the system presents a risk or a serious incident occurs?", visibleIf: aipFull }),
			{ id: "aipReviewDate", type: "date", label: "Next review date" },
			{ id: "aipReassessTriggers", type: "multiselect", label: "Events that trigger a reassessment before that date", options: AIP_REASSESS }
		]
	};

	var AIPATH_STEPS = AIP_INTAKE_STEPS
		.concat([AIP_TRIGGER_STEP])
		.concat(AIP_CORE_STEPS)
		.concat([AIP_IMPACT_STEP])
		.concat(AIP_GENAI_STEPS)
		.concat(AIP_AIACT_STEPS)
		.concat([AIP_GOVERNANCE_STEP]);

	/* ---------------- Answers seen by the result ----------------
	 * aipathAsked: the question ids the pathway showed for these answers.
	 * aipathDerive: a copy of the answers with every hidden answer removed (a
	 * stale answer to a question that is no longer shown never produces a
	 * finding) and with the values the standalone result functions expect under
	 * their own ids, taken from the question the pathway asked instead. */

	function aipathAsked(a) {
		var asked = {};
		AIPATH_STEPS.forEach(function (s) {
			if (s.visibleIf && !s.visibleIf(a)) return;
			s.questions.forEach(function (q) { if (!q.visibleIf || q.visibleIf(a)) asked[q.id] = true; });
		});
		if (aipGenAiOn(a)) {
			if (asked.oversightMode) asked.gaiHumanReview = true;
			if (aipEuOn(a) && !aipProhibited(a)) asked.gaiDisclosure = true;
		}
		if (aipEuOn(a) && !aipProhibited(a) && aipChat(a)) asked.aiaInteracts = true;
		return asked;
	}

	function aipathDerive(a) {
		var asked = aipathAsked(a), d = {};
		var pathIds = {};
		AIPATH_STEPS.forEach(function (s) { s.questions.forEach(function (q) { pathIds[q.id] = true; }); });
		Object.keys(a).forEach(function (k) {
			var base = /Note$/.test(k) && pathIds[k.slice(0, -4)] ? k.slice(0, -4) : k;
			if (pathIds[base] && !asked[base]) return;
			d[k] = a[k];
		});
		// AI Risk Assessment ids
		if (d.annexIIIArea) d.highRiskAnnexIII = aipIsAnnexIII(d) ? "Yes" : (d.annexIIIArea === "Not sure" ? "Unsure" : "No");
		if (d.oversightAssigned) d.humanOversight = d.oversightAssigned;
		if (d.gaiProviderUse) d.providerTraining = d.gaiProviderUse === "Yes" ? "Yes" : (d.gaiProviderUse === "Not sure" ? "Unsure" : "No");
		d.ownersAssigned = d.aipSystemOwner ? "Yes" : "No";
		d.auditFrequency = d.aipReviewDate ? "Yes" : "No";
		// Generative AI ids
		if (asked.gaiHumanReview && d.oversightMode) {
			d.gaiHumanReview = { "Before every decision takes effect": "Always", "On flagged or contested cases only": "For high-impact uses" }[d.oversightMode] || "No";
		}
		if (asked.gaiDisclosure) {
			if (aipTransparencyApplies(d)) { if (d.aiaTransparencyDone) d.gaiDisclosure = d.aiaTransparencyDone; else delete d.gaiDisclosure; }
			else d.gaiDisclosure = "Not applicable";
		}
		if (asked.aiaInteracts && aipChat(d)) d.aiaInteracts = "Yes";
		return d;
	}

	/* ---------------- Findings ----------------
	 * Every finding carries the question ids it rests on (qs, the first is the
	 * one it belongs to) and the part of the pathway that owns it. */

	var AIP_SEV = ["low", "medium", "high"];
	function aipF(title, detail, severity, qs) { return { title: title, detail: detail, severity: severity, qs: qs }; }

	// aiResult findings the pathway keeps, with the questions behind them. Its
	// regulatory findings are replaced by the AI Act module.
	var AIP_AI_FACTOR_QS = {
		"Broad autonomy without logging": ["loggingInPlace", "autonomyLevel"],
		"Undocumented multi-agent chain": ["multiAgentDocumented", "multiAgent"],
		"Broad access to sensitive systems/data": ["broadDataAccess"],
		"Business-critical data without full oversight": ["businessCriticalData", "loggingInPlace", "oversightAssigned"],
		"Possible competitor/external exposure": ["competitorExposure"],
		"Provider trains on your data": ["gaiProviderUse"],
		"Unclear if provider trains on your data": ["gaiProviderUse"],
		"No legal/compliance review on record": ["legalReview"],
		"No recurring audit cadence defined": ["aipReviewDate"]
	};

	function aipathOwnFindings(d, tier) {
		var f = [];
		var sig = aipSignificant(d);
		// Core
		if (d.oversightAssigned === "No") f.push(aipF("No assigned human oversight", "Name the people or roles who oversee the system, with the competence, training and authority to disregard or override its output.", sig ? "high" : "medium", ["oversightAssigned"]));
		if (d.oversightCompetence === "No" || d.oversightCompetence === "Partially") f.push(aipF("Oversight without full competence or authority", "Oversight only counts if the people assigned understand the output and can disregard or override it.", "medium", ["oversightCompetence"]));
		if (d.automationBias === "No") f.push(aipF("Automation bias not addressed", "Show the output with its confidence and limits, require a reason to follow it in sensitive cases, and keep the workload low enough for real review.", "medium", ["automationBias"]));
		if (d.gaiUserGuidance === "No" || d.gaiUserGuidance === "Partially") f.push(aipF("Users not trained on the system's limits", "Train the people who use or oversee the system on what it gets wrong, so they do not over-rely on it.", d.gaiUserGuidance === "No" ? "medium" : "low", ["gaiUserGuidance"]));
		if (d.biasEvaluated === "No" || d.biasEvaluated === "Not possible with the data available") f.push(aipF("No check for unequal outcomes", "Without error rates or outcomes compared across groups, a discrimination risk cannot be rated with confidence. Where the data does not allow it, record why and what is done instead.", sig ? "high" : "medium", ["biasEvaluated"]));
		if (d.loggingInPlace === "No") f.push(aipF("Actions and data access not logged", "Log what the system does and reads, attributable to an owner, so incidents can be traced and decisions reconstructed.", "medium", ["loggingInPlace"]));
		if (d.thirdPartyData === "Yes" && !d.thirdPartyDataNote) f.push(aipF("Third-party data without a provenance record", "Record where the training or input data comes from, under what licence or lawful access, and how its quality was checked.", "low", ["thirdPartyData"]));
		if (d.oversightMode === "No human review" && sig) f.push(aipF("Significant decisions without human review", "Decisions with legal or similarly significant effects reach people with no human acting on them. Add review before they take effect; where personal data is involved, Article 22 GDPR applies as well.", "high", ["oversightMode", "aipDecisionEffect"]));
		else if (tier.full && sig && d.oversightMode && d.oversightMode !== AIP_OVERSIGHT_MODES[0]) f.push(aipF("No human makes the final decision", "At impact level III and above a person should make the final decision on each case before it takes effect, as the Canadian Directive on Automated Decision-Making requires from its level III.", "medium", ["oversightMode", "aipDecisionEffect"]));
		// Impact
		var inh = riskLevelFor(FRIA_SEVERITY.indexOf(d.friaInherentSeverity), FRIA_LIKELIHOOD.indexOf(d.friaInherentLikelihood));
		var res = riskLevelFor(FRIA_SEVERITY.indexOf(d.friaResidualSeverity), FRIA_LIKELIHOOD.indexOf(d.friaResidualLikelihood));
		var ORDER = ["Low", "Medium", "High", "Very High"];
		if (!d.harmsDescription) f.push(aipF("Harms not described", "Describe what could go wrong, for whom, and how it would show up. The ratings below mean little without it.", "medium", ["harmsDescription"]));
		if (!inh) f.push(aipF("Inherent risk not rated", "Rate severity and likelihood before measures, so the effect of the measures can be shown.", "low", ["friaInherentSeverity"]));
		if (inh && !res) f.push(aipF("Residual risk not rated", "Rate severity and likelihood with every measure in place.", "low", ["friaResidualSeverity"]));
		if (inh && res && ORDER.indexOf(res) > ORDER.indexOf(inh)) f.push(aipF("Residual above inherent", "The residual rating is higher than the inherent one. Check both ratings.", "medium", ["friaResidualSeverity", "friaInherentSeverity"]));
		if (res === "High" || res === "Very High") f.push(aipF("High residual risk to people", "Do not deploy until further measures bring the risk down, or the decision to accept it is taken and recorded at the right level.", "high", ["friaResidualSeverity", "friaResidualLikelihood"]));
		if (inh && inh !== "Low" && !d.mitigationMeasures) f.push(aipF("No measures recorded", "The inherent risk is " + inh.toLowerCase() + " and no measure is recorded against it.", "medium", ["mitigationMeasures"]));
		if (tier.full) {
			if (!(d.rightsAtRisk || []).length) f.push(aipF("No rights identified", "Record which fundamental rights the system could interfere with, even where the risk is low.", "medium", ["rightsAtRisk"]));
			if (d.providerInfoReviewed === "No" || d.providerInfoReviewed === "Partially") f.push(aipF("Provider information not fully reviewed", "Read the provider's instructions, documentation or model card for known limitations, accuracy and foreseeable misuse before rating the risk.", "medium", ["providerInfoReviewed"]));
			if (!d.materialiseMeasures) f.push(aipF("No plan for when a risk materialises", "Say who is told, how affected people are contacted, and how decisions are corrected.", "medium", ["materialiseMeasures"]));
			if (!d.aipSocietalImpact) f.push(aipF("Effects beyond individuals not considered", "ISO/IEC 42005 asks for effects on groups, society and the environment as well as on individuals.", "low", ["aipSocietalImpact"]));
		}
		if (d.complaintMechanism === "No") f.push(aipF("No way to complain or contest", "Give affected people a way to contest an outcome.", sig ? "high" : "medium", ["complaintMechanism"]));
		if (d.explanationProcess === "No") f.push(aipF("No way to explain decisions", "Be able to tell an affected person what role the system played in a decision about them and the main elements of that decision.", "medium", ["explanationProcess"]));
		// Governance
		if (!d.aipSystemOwner) f.push(aipF("No system owner", "Name the person or role accountable for the system across its life.", "medium", ["aipSystemOwner"]));
		if (!d.aipApprover) f.push(aipF("No approver named", tier.index === 3 ? "At impact level IV the decision belongs at the most senior level that owns the risk (NIST AI RMF GOVERN 2.3)." : "Name who takes the decision to deploy.", tier.index === 3 ? "high" : "medium", ["aipApprover"]));
		if (d.aipDecision === AIP_DECISIONS[2]) f.push(aipF("Decision: reject", "The assessment ends in a decision not to deploy. Record the reasons and what would have to change.", "high", ["aipDecision"]));
		else if (d.aipDecision === AIP_DECISIONS[3] || !d.aipDecision) f.push(aipF("No decision recorded", "Record the decision: approve, approve with conditions, or reject.", "low", ["aipDecision"]));
		else if (d.aipDecision === AIP_DECISIONS[1] && !d.aipConditions) f.push(aipF("Conditions not recorded", "An approval with conditions needs the conditions, each with an owner and a date.", "medium", ["aipConditions", "aipDecision"]));
		if (!(d.aipReassessTriggers || []).length) f.push(aipF("No reassessment triggers", "Name the events that bring the assessment back before the review date: a new model, a new purpose, a new data source, an incident.", "low", ["aipReassessTriggers"]));
		if (d.suspensionProcess === "No") f.push(aipF("No route to suspend and report", "Decide who can stop the system, and how the provider and any authority are told, before it is needed.", "medium", ["suspensionProcess"]));
		else if (d.suspensionProcess === "Partially") f.push(aipF("Suspension and reporting route incomplete", "Complete the route to stop the system and report a risk or a serious incident.", "low", ["suspensionProcess"]));
		if (tier.full && !d.aipEvidence) f.push(aipF("No evidence referenced", "List the test reports, model cards, contracts and earlier assessments the answers rest on.", "low", ["aipEvidence"]));
		return f;
	}

	/* ---------------- EU AI Act module result ----------------
	 * Classification and the obligations for each role held, each linked to its
	 * crosswalk row and its AI Act Digest article. Closes the gap aiResult()
	 * states: Article 50 and the general-purpose AI model duties are screened. */

	var AIP_HR_III = "2 December 2027 (Annex III)";
	var AIP_HR_I = "2 August 2028 (Annex I)";
	function aipStatus(v) {
		if (v === "Yes") return "In place";
		if (v === "Partially") return "Partly";
		if (v === "No") return "Gap";
		return "Not assessed";
	}

	function aiActResult(a) {
		var ob = [], f = [];
		function add(title, role, applies, art, row, status) { ob.push({ title: title, role: role, applies: applies, art: art, row: row || null, status: status || "Applies" }); }
		var roles = a.aiaRole || [];
		if (!roles.length) f.push(aipF("Role not set", "Pick the role or roles you hold for this system; the obligations depend on it.", "medium", ["aiaRole"]));

		// Article 4 applies to every provider and deployer.
		add("AI literacy: support it among staff and others who operate the system on your behalf", "Provider and deployer", "2 February 2025", "art-4", "r01", aipStatus(a.gaiUserGuidance));

		if (a.prohibitedUse === "Yes") {
			add("Prohibited practice: do not place on the market, put into service or use", "Everyone", "2 February 2025 (points (ba) and (bb) from 2 December 2026)", "art-5", "r02", "Gap");
			f.push(aipF("Prohibited practice", "The use appears to fall under Article 5. Stop development or use and escalate to legal. The rest of the AI Act module is not shown.", "high", ["prohibitedUse"]));
			return { classification: "Prohibited", obligations: ob, findings: f };
		}
		add("Screen the use against the prohibited practices", "Everyone", "2 February 2025 (points (ba) and (bb) from 2 December 2026)", "art-5", "r02", a.prohibitedUse === "No" ? "In place" : "Not assessed");
		var unresolved = false;
		if (a.prohibitedUse === "Unsure") { unresolved = true; f.push(aipF("Prohibited-use status unclear", "Confirm with legal whether the use falls under Article 5 before going further. Until then the classification is unresolved.", "high", ["prohibitedUse"])); }

		var iii = aipIsAnnexIII(a), hrIII = aipHighRiskIII(a), hrI = a.highRiskAnnexI === "Yes";
		if (a.annexIIIArea === "Not sure") { unresolved = true; f.push(aipF("Annex III status unclear", "Confirm whether the intended purpose falls under an Annex III use; the high-risk obligations depend on it.", "medium", ["annexIIIArea"])); }
		if (a.highRiskAnnexI === "Unsure") { unresolved = true; f.push(aipF("Annex I status unclear", "Confirm whether the product falls under Annex I legislation that requires third-party conformity assessment.", "medium", ["highRiskAnnexI"])); }
		if (iii && a.aiaArt63 === "Not sure") { unresolved = true; f.push(aipF("Article 6(3) not settled", "Decide whether one of the four conditions applies and document it, or treat the system as high-risk.", "medium", ["aiaArt63"])); }
		if (iii && aipArt63Claimed(a) && a.aiaProfiling === "Yes") f.push(aipF("Article 6(3) not available: the system profiles people", "An Annex III system that profiles natural persons is always high-risk, whatever condition of Article 6(3) applies.", "high", ["aiaProfiling", "aiaArt63"]));
		if (aipArt63Exempt(a) && aipProviderRole(a)) {
			add("Document the Article 6(3) assessment before placing on the market and register under Article 49(2)", "Provider", AIP_HR_III, "art-6", "r03", a.aiaArt63Documented === "Yes" ? "In place" : (a.aiaArt63Documented === "No" ? "Gap" : "Not assessed"));
			if (a.aiaArt63Documented === "No") f.push(aipF("Article 6(3) reliance not documented", "A provider relying on Article 6(3) documents the assessment before placing the system on the market and registers it (Articles 6(4) and 49(2)).", "medium", ["aiaArt63Documented"]));
		}

		var classification = hrIII && hrI ? "High-risk (Annex I and III)" : (hrIII ? "High-risk (Annex III)" : (hrI ? "High-risk (Annex I)" : "Not high-risk"));
		if (unresolved && classification === "Not high-risk") classification = "Unresolved";
		var hrDate = hrIII && !hrI ? AIP_HR_III : (hrI && !hrIII ? AIP_HR_I : AIP_HR_III + "; " + AIP_HR_I);

		if (hrIII || hrI) {
			if (aipProviderRole(a)) {
				add("Classify against both high-risk routes and record it", "Provider", hrDate, "art-6", "r03");
				add("Risk management system across the lifecycle", "Provider", hrDate, "art-9", "r05");
				add("Data and data governance for training, validation and testing", "Provider", hrDate, "art-10", "r06");
				add("Annex IV technical documentation, kept for ten years", "Provider", hrDate, "art-11", "r07");
				add("Automatic event logging, logs kept at least six months", "Provider", hrDate, "art-12", "r08");
				add("Transparency and instructions for use for deployers", "Provider", hrDate, "art-13", "r09");
				add("Human oversight designed in", "Provider", hrDate, "art-14", "r10", aipStatus(a.oversightAssigned === "Yes" && a.oversightCompetence === "Yes" ? "Yes" : (a.oversightAssigned ? (a.oversightAssigned === "No" ? "No" : "Partially") : "")));
				add("Accuracy, robustness and cybersecurity", "Provider", hrDate, "art-15", "r11");
				add("Quality management system", "Provider", hrDate, "art-17", "r12");
				add("Conformity assessment, EU declaration, CE marking, registration", "Provider", hrDate, "art-43", "r13");
				add("Post-market monitoring", "Provider", hrDate, "art-72", "r14");
				add("Corrective action and serious incident reporting", "Provider", hrDate, "art-73", "r15");
				add("Name and contact on the system, accessibility", "Provider", hrDate, "art-16", "r27");
			}
			if (aipDeployer(a)) {
				add("Use according to the instructions for use, with assigned human oversight", "Deployer", hrDate, "art-26", "r16", aipStatus(a.oversightAssigned === "Yes" ? (a.oversightCompetence === "Yes" ? "Yes" : "Partially") : a.oversightAssigned));
				add("Input data relevant and representative, where you control it", "Deployer", hrDate, "art-26", "r17");
				add("Monitor, report risks and serious incidents, suspend use; keep logs six months", "Deployer", hrDate, "art-26", "r18", aipStatus(a.suspensionProcess));
				add("Inform workers' representatives before use at work, and inform people subject to decisions", "Deployer", hrDate, "art-26", "r19", aipStatus(a.affectedAware === "Planned" ? "Partially" : a.affectedAware));
				if (a.deployerType === "Body governed by public law") add("Register the use in the EU database", "Deployer (public authority)", hrDate, "art-49", "r20");
				if (hrIII) {
					var fa = friaApplicability(a);
					if (fa.status === "Required" || fa.status === "Check") add("Fundamental rights impact assessment before first use" + (fa.status === "Check" ? " (check applicability)" : ""), "Deployer", AIP_HR_III, "art-27", "r21", "Not assessed");
					if (aipDecides(a)) add("Explain the role of the system in individual decisions on request", "Deployer", "2 August 2026 (Article 113); in practice from 2 December 2027, when Annex III systems are classified as high-risk (Article 113(c)(i))", "art-86", "r22", aipStatus(a.explanationProcess === "Planned" ? "Partially" : a.explanationProcess));
				}
				if (a.affectedAware === "No") f.push(aipF("People are not told", "Deployers of Annex III systems that make or assist decisions about people must tell them they are subject to the system (Article 26(11)).", "medium", ["affectedAware"]));
			}
			if (aipHasRole(a, 2)) add("Importer: verify conformity assessment, documentation and marking before placing on the market", "Importer", hrDate, "art-23", null);
			if (aipHasRole(a, 3)) add("Distributor: verify marking, declaration and instructions before making available", "Distributor", hrDate, "art-24", null);
			if (aipDeployer(a) || aipHasRole(a, 2) || aipHasRole(a, 3)) add("Know when you become the provider (name, substantial modification, change of purpose)", "Deployer, importer, distributor", hrDate, "art-25", "r04");
		}
		if (aipDeployer(a) && a.intendedPurposeAligned === "No") f.push(aipF("Use outside the intended purpose", "Using a system outside the intended purpose in the provider's instructions can make you its provider under Article 25(1), with the full provider obligations if it is or becomes high-risk.", "high", ["intendedPurposeAligned"]));
		else if (aipDeployer(a) && (a.intendedPurposeAligned === "Partially" || a.intendedPurposeAligned === "Not sure")) f.push(aipF("Intended purpose not confirmed", "Check the use against the provider's instructions for use.", "medium", ["intendedPurposeAligned"]));

		// Article 50
		var tStatus = aipStatus(a.aiaTransparencyDone);
		var tAny = false;
		if (aipProviderRole(a) && aipInteracts(a)) { tAny = true; add("Tell people they are interacting with an AI system, unless obvious", "Provider", "2 August 2026", "art-50", "r23", tStatus); }
		if (aipProviderRole(a) && a.aipGenerates === "Yes") { tAny = true; add("Mark synthetic audio, image, video or text in a machine-readable way", "Provider", "2 August 2026; generators on the market before then by 2 December 2026", "art-50", "r23", tStatus); }
		if (aipDeployer(a) && a.aiaEmotion === "Yes") { tAny = true; add("Inform people exposed to emotion recognition or biometric categorisation", "Deployer", "2 August 2026", "art-50", "r24", tStatus); }
		if (aipDeployer(a) && (a.aiaDeepfake === AIA_DEEPFAKE[1] || a.aiaDeepfake === AIA_DEEPFAKE[3])) { tAny = true; add("Disclose deep fakes", "Deployer", "2 August 2026", "art-50", "r24", tStatus); }
		if (aipDeployer(a) && (a.aiaDeepfake === AIA_DEEPFAKE[2] || a.aiaDeepfake === AIA_DEEPFAKE[3])) { tAny = true; add("Disclose AI-generated text published on matters of public interest, unless under editorial responsibility", "Deployer", "2 August 2026", "art-50", "r24", tStatus); }
		if (tAny && a.aiaTransparencyDone === "No") f.push(aipF("Transparency duties not met", "The Article 50 duties that apply to your role are not in place. They apply from 2 August 2026.", "medium", ["aiaTransparencyDone"]));
		else if (tAny && a.aiaTransparencyDone === "Partially") f.push(aipF("Transparency duties partly met", "Complete the Article 50 measures that apply to your role.", "low", ["aiaTransparencyDone"]));

		// General-purpose AI models
		if (aipGpai(a)) {
			var gpDate = "2 August 2025; models on the market before then by 2 August 2027";
			var exempt = aipOpenSource(a) && !aipSystemic(a);
			if (aipSystemic(a)) add("Notify the Commission within two weeks of meeting the systemic risk threshold", "GPAI model provider", "2 August 2025", "art-52", "r28");
			if (a.aiaGpaiSystemic === "Not sure") f.push(aipF("Systemic risk status unclear", "Track cumulative training compute against the 10^25 FLOP presumption and check for a Commission designation.", "medium", ["aiaGpaiSystemic"]));
			if (!exempt) add("Technical documentation (Annex XI) and information for downstream providers (Annex XII)", "GPAI model provider", gpDate, "art-53", "r25", aipStatus(a.aiaGpaiDocs));
			add("Copyright policy, including rights reservations", "GPAI model provider", gpDate, "art-53", "r25", aipStatus(a.aiaGpaiCopyright));
			add("Public summary of training content on the AI Office template", "GPAI model provider", gpDate, "art-53", "r25", aipStatus(a.aiaGpaiSummary));
			if (a.aiaGpaiOutsideEu === "Yes" && !exempt) add("Authorised representative in the Union", "GPAI model provider", gpDate, "art-54", "r25", a.aiaGpaiRep === "Yes" ? "In place" : (a.aiaGpaiRep === "No" ? "Gap" : "Not assessed"));
			if (aipSystemic(a)) {
				add("Model evaluation including adversarial testing; assess and mitigate systemic risks", "GPAI model provider", gpDate, "art-55", "r26", aipStatus(a.aiaGpaiEval));
				add("Track and report serious incidents to the AI Office", "GPAI model provider", gpDate, "art-55", "r26", aipStatus(a.aiaGpaiIncidents));
				add("Cybersecurity for the model and its infrastructure", "GPAI model provider", gpDate, "art-55", "r26", aipStatus(a.aiaGpaiCyber));
			}
			[["aiaGpaiDocs", "Model documentation incomplete", "Keep the Annex XI documentation and give downstream providers the Annex XII information."],
			 ["aiaGpaiCopyright", "Copyright policy missing or partial", "Adopt a policy to comply with EU copyright law, including machine-readable rights reservations."],
			 ["aiaGpaiSummary", "Training content summary missing or partial", "Publish the summary of training content on the AI Office template."],
			 ["aiaGpaiEval", "Systemic risk evaluation missing or partial", "Evaluate the model with standardised protocols, including adversarial testing, and mitigate systemic risks."],
			 ["aiaGpaiIncidents", "Serious incident reporting missing or partial", "Track, document and report serious incidents to the AI Office without undue delay."],
			 ["aiaGpaiCyber", "Model cybersecurity missing or partial", "Protect the model and its physical infrastructure adequately."]].forEach(function (g) {
				if (g[0] === "aiaGpaiDocs" && exempt) return;
				if (/Eval|Incidents|Cyber/.test(g[0]) && !aipSystemic(a)) return;
				if (a[g[0]] === "No") f.push(aipF(g[1], g[2], "high", [g[0]]));
				else if (a[g[0]] === "Partially") f.push(aipF(g[1], g[2], "medium", [g[0]]));
			});
			if (a.aiaGpaiOutsideEu === "Yes" && !exempt && a.aiaGpaiRep === "No") f.push(aipF("No authorised representative in the Union", "A provider established outside the EU appoints one by written mandate before placing the model on the market (Article 54).", "high", ["aiaGpaiRep"]));
		}
		if (a.gaiUserGuidance === "No") f.push(aipF("AI literacy not supported", "Article 4 asks providers and deployers to take measures to support AI literacy among the people who operate the system for them.", "medium", ["gaiUserGuidance"]));
		return { classification: classification, obligations: ob, findings: f };
	}

	/* ---------------- Pathway result ----------------
	 * One register: the findings of the AI Risk Assessment (business factors),
	 * the Generative AI Risk Assessment, the AI Act module and the pathway's own
	 * core, impact and governance checks. Findings on the same question merge
	 * into one line, kept at the higher severity, tagged with its owner and any
	 * other part that raised it, and listed against every framework entry its
	 * questions map to. */

	var AIP_Q_GROUP = (function () {
		var g = {};
		AIPATH_STEPS.forEach(function (s) { s.questions.forEach(function (q) { g[q.id] = s.group; }); });
		g.gaiHumanReview = "core";
		return g;
	})();
	function aipTag(q, a) {
		var grp = AIP_Q_GROUP[q] || "core";
		if (q === "gaiDisclosure") grp = aipEuOn(a) ? "aiact" : "genai";
		if (grp === "intake" || grp === "triggers") grp = "core";
		return AIP_GROUP_LABEL[grp];
	}

	function aipathResult(a) {
		var tier = aipathTier(a);
		var d = aipathDerive(a);
		var asked = aipathAsked(a);
		var gen = aipGenAiOn(d), eu = aipEuOn(d);
		var raw = [];

		aiResult(d).factors.forEach(function (x) {
			var qs = AIP_AI_FACTOR_QS[x.title];
			if (qs) raw.push({ title: x.title, detail: x.detail, severity: x.severity, qs: qs, by: "Core" });
		});
		var g = null;
		if (gen) {
			g = gaiResult(d);
			(g.factors || []).forEach(function (x) {
				var qs = null;
				GAI_CHECKS.forEach(function (c) { if (c.title === x.title) qs = [c.q]; });
				if (x.title === "Personal data sent to a model provider") qs = ["gaiProviderUse", "gaiPromptData"];
				if (qs) raw.push({ title: x.title, detail: x.detail, severity: x.severity, qs: qs, by: "GenAI", gai: true });
			});
		}
		aipathOwnFindings(d, tier).forEach(function (x) { x.by = aipTag(x.qs[0], d); raw.push(x); });
		var act = null;
		if (eu) {
			act = aiActResult(d);
			act.findings.forEach(function (x) { x.by = "AI Act"; raw.push(x); });
		}

		// Merge on the question each finding belongs to.
		var byQ = {}, order = [];
		raw.forEach(function (x) {
			var k = x.qs[0];
			var cur = byQ[k];
			if (!cur) {
				byQ[k] = { title: x.title, detail: x.detail, severity: x.severity, qs: x.qs.slice(), tag: aipTag(k, d), also: [], gai: !!x.gai };
				if (x.by !== byQ[k].tag) byQ[k].also.push(x.by);
				order.push(k);
				return;
			}
			if (AIP_SEV.indexOf(x.severity) > AIP_SEV.indexOf(cur.severity)) { cur.title = x.title; cur.detail = x.detail; cur.severity = x.severity; }
			x.qs.forEach(function (q) { if (cur.qs.indexOf(q) === -1) cur.qs.push(q); });
			if (x.by !== cur.tag && cur.also.indexOf(x.by) === -1) cur.also.push(x.by);
			if (x.gai) cur.gai = true;
		});
		var findings = order.map(function (k) { return byQ[k]; });
		findings.sort(function (x, y) { return AIP_SEV.indexOf(y.severity) - AIP_SEV.indexOf(x.severity); });

		var qSev = {};
		findings.forEach(function (x) {
			x.qs.forEach(function (q) { if (!qSev[q] || AIP_SEV.indexOf(x.severity) > AIP_SEV.indexOf(qSev[q])) qSev[q] = x.severity; });
			var nist = [], iso = [], sg = [], gai = [], owasp = [];
			x.qs.forEach(function (q) {
				var m = AIPATH_FRAMEWORK_MAP[q];
				if (m) {
					m[0].forEach(function (i) { if (nist.indexOf(i) === -1) nist.push(i); });
					m[1].forEach(function (i) { if (iso.indexOf(i) === -1) iso.push(i); });
					if (gen) m[2].forEach(function (i) { if (sg.indexOf(SG_DIMENSIONS[i]) === -1) sg.push(SG_DIMENSIONS[i]); });
				}
				if (gen) GAI_CHECKS.forEach(function (c) {
					if (c.q !== q) return;
					c.nist.forEach(function (i) { if (gai.indexOf(NIST_GAI_RISKS[i]) === -1) gai.push(NIST_GAI_RISKS[i]); });
					c.owasp.forEach(function (i) { var o = OWASP_LLM[i].split(" ")[0]; if (owasp.indexOf(o) === -1) owasp.push(o); });
				});
			});
			x.refs = { nist: nist, iso: iso, sg: sg, gai: gai, owasp: owasp };
		});

		var cov = aipathCoverage(d, asked, qSev);
		var worst = findings.length ? findings[0].severity : null;
		var overall = worst === "high" ? "High" : (worst === "medium" ? "Medium" : "Low");
		var classification = act ? act.classification : (eu ? "Not screened" : "Not in scope (no EU nexus)");
		var modules = ["Core", "Impact"];
		if (gen) modules.push("GenAI");
		if (eu) modules.push("AI Act");
		modules.push("Governance");

		var friaStatus = null;
		if (eu && act && act.classification !== "Prohibited" && aipDeployer(d) && aipHighRiskIII(d)) {
			var fa = friaApplicability(d);
			if (fa.status === "Required" || fa.status === "Check") friaStatus = fa;
		}
		var dpia = aipPersonal(d);

		var prohibited = classification === "Prohibited";
		var badgeLevel = prohibited ? "High" : overall;
		var verdict = prohibited
			? "The use appears to be a prohibited practice under Article 5 of the EU AI Act. Stop and escalate before anything else on this page."
			: (overall === "High"
				? "At least one finding is serious enough to resolve before deployment or wider rollout."
				: (overall === "Medium" ? "No blocking finding, but several controls are missing or partial. Plan them with owners and dates." : "No significant finding from your answers. Reassess on the events listed in governance."));
		var level = "Level " + tier.level;
		return {
			aipath: true,
			badgeLevel: badgeLevel,
			badgeText: prohibited ? "Prohibited practice" : (overall + " risk"),
			verdictDetail: verdict,
			tier: tier,
			overall: overall,
			classification: classification,
			modules: modules,
			findings: findings,
			factors: findings.map(function (x) { return { title: x.title, detail: x.detail, severity: x.severity }; }),
			obligations: act ? act.obligations : [],
			coverage: cov,
			gaiTables: g && g.tables ? g.tables : [],
			handovers: { dpia: dpia, fria: friaStatus ? friaStatus.status : null, friaDetail: friaStatus ? friaStatus.detail : "" },
			stats: [
				["Impact level", tier.level + (tier.missing.length ? " (provisional)" : ""), tier.pct + " percent of the maximum score"],
				["Highest finding", overall, findings.length + " finding" + (findings.length === 1 ? "" : "s")],
				["EU AI Act", classification, eu ? (act ? act.obligations.length + " obligations listed" : "") : "module not opened"],
				["Modules opened", String(modules.length), modules.join(", ")]
			],
			tables: [],
			help: "",
			historyLabel: level + " - " + (prohibited ? "Prohibited" : overall + " risk") + " - AI Act: " + classification,
			level: overall
		};
	}

	/* ---------------- Handovers ----------------
	 * The FRIA and the DPIA stay separate tools. The FRIA seed is mostly a copy:
	 * the impact, oversight and intake questions use the FRIA's own ids. */

	function aipathSeedFria(a) {
		var d = aipathDerive(a), seed = {};
		FRIA_STEPS.forEach(function (s) {
			s.questions.forEach(function (q) {
				if (d[q.id] !== undefined) seed[q.id] = Array.isArray(d[q.id]) ? d[q.id].slice() : d[q.id];
				if (d[q.id + "Note"] !== undefined) seed[q.id + "Note"] = d[q.id + "Note"];
			});
		});
		if (d.description) seed.deployerProcess = d.description;
		if (d.aipApprover) seed.friaGovernance = d.aipApprover;
		if (d.aipReviewDate) seed.friaReviewDate = d.aipReviewDate;
		seed.friaDpia = aipPersonal(d) ? "In progress" : "Not applicable (no personal data)";
		return seed;
	}

	function aipathSeedDpia(a) {
		var d = aipathDerive(a);
		var t = [DPIA_TRIGGERS[7]];
		if (aipDecides(d)) t.unshift(DPIA_TRIGGERS[0]);
		if (d.aipDecisionEffect === AIP_DECISION_EFFECTS[3] || (aipSignificant(d) && d.oversightMode === "No human review")) t.splice(t.indexOf(DPIA_TRIGGERS[7]), 0, DPIA_TRIGGERS[1]);
		var data = d.gaiPromptData || [];
		if (data.indexOf("Special category data") !== -1) t.push(DPIA_TRIGGERS[3]);
		if (AIP_SCALES.indexOf(d.affectedScale) >= 2) t.push(DPIA_TRIGGERS[4]);
		if ((d.friaVulnerable || []).length) t.push(DPIA_TRIGGERS[6]);
		var order = DPIA_TRIGGERS.slice();
		t.sort(function (x, y) { return order.indexOf(x) - order.indexOf(y); });
		var seed = {
			name: d.name || "",
			description: d.description || "",
			dpiaTriggers: t,
			specialCategory: data.indexOf("Special category data") !== -1 ? "Yes" : "No"
		};
		if (d.firstUseDate) seed.goLiveDate = d.firstUseDate;
		if (d.gaiModelSource === "Third-party model through an API") seed.processorsInvolved = "Yes";
		if (d.harmsDescription) seed.harmsDetail = d.harmsDescription;
		if (d.aipReviewDate) seed.reviewDate = d.aipReviewDate;
		return seed;
	}

	/* ---------------- Rendering ---------------- */

	function aipTable(head, rows) {
		var tbl = el("table", { class: "paa-table" });
		tbl.appendChild(el("tr", {}, head.map(function (h) { return el("th", {}, [h]); })));
		rows.forEach(function (r) { tbl.appendChild(el("tr", {}, r.map(function (c) { return el("td", {}, [c]); }))); });
		return tbl;
	}
	function aipLink(href, text) {
		var ext = /^https?:/.test(href);
		return ext ? el("a", { href: href, target: "_blank", rel: "noopener noreferrer" }, [text]) : el("a", { href: href }, [text]);
	}

	function renderAipathResult(r, answers) {
		root.appendChild(el("div", { class: "paa-result-head" }, [
			el("span", { class: "paa-badge " + badgeClass(r.badgeLevel) }, [r.badgeText]),
			el("span", { class: "paa-badge " + badgeClass(r.tier.index >= 2 ? "High" : (r.tier.index === 1 ? "Medium" : "Low")) }, ["Impact level " + r.tier.level]),
			el("span", {}, ["EU AI Act: " + r.classification])
		]));
		root.appendChild(el("p", { class: "paa-hero-meaning" }, [r.verdictDetail]));
		root.appendChild(el("div", { class: "paa-stats" }, r.stats.map(function (s) { return statTile(s[0], s[1], s[2]); })));

		// Handovers
		if (r.handovers.fria) {
			var fBox = el("div", { class: "paa-callout sev-high" }, [
				el("strong", {}, ["A fundamental rights impact assessment is " + (r.handovers.fria === "Required" ? "required" : "possibly required") + ". "]),
				r.handovers.friaDetail + " The FRIA picks up from here: the intake, oversight and impact answers carry over under the same questions, and it asks only what is left (period and frequency of use, reuse of earlier assessments, notification)."
			]);
			var toFria = el("button", { class: "button" }, ["Continue to the FRIA"]);
			toFria.addEventListener("click", function () { startModule("fria", aipathSeedFria(answers)); });
			fBox.appendChild(el("div", { class: "paa-callout-action" }, [toFria]));
			root.appendChild(fBox);
		}
		if (r.handovers.dpia) {
			var dBox = el("div", { class: "paa-callout sev-medium" }, [
				el("strong", {}, ["Personal data is involved. "]),
				"Whether a DPIA is required turns on the Article 35(3) criteria, which the Full DPIA asks first. Name, description, date, harms, special category data, processors and the criteria these answers already imply carry over. Severity and likelihood are left for you to rate there, because the DPIA rates harm from the processing, not the interference with rights rated here."
			]);
			var toDpia = el("button", { class: "button" }, ["Continue to the Full DPIA"]);
			toDpia.addEventListener("click", function () { startModule("dpia", aipathSeedDpia(answers)); });
			dBox.appendChild(el("div", { class: "paa-callout-action" }, [toDpia]));
			root.appendChild(dBox);
		}

		// Register
		var list = el("div", {});
		if (!r.findings.length) list.appendChild(el("p", { class: "paa-no-factors" }, ["No findings from your answers."]));
		r.findings.forEach(function (x) {
			var refs = [];
			if (x.refs.nist.length) refs.push("NIST AI RMF " + x.refs.nist.join(", "));
			if (x.refs.gai.length) refs.push("NIST AI 600-1: " + x.refs.gai.join(", "));
			if (x.refs.owasp.length) refs.push("OWASP " + x.refs.owasp.join(", "));
			if (x.refs.iso.length) refs.push("ISO/IEC 42001 " + x.refs.iso.join(", "));
			if (x.refs.sg.length) refs.push("Singapore: " + x.refs.sg.join(", "));
			list.appendChild(el("div", { class: "paa-factor sev-" + x.severity }, [
				el("p", {}, [el("strong", {}, ["[" + x.tag + (x.also.length ? ", also " + x.also.join(", ") : "") + "] " + x.title + ": "]), x.detail]),
				refs.length ? el("p", { class: "paa-help" }, [refs.join(" | ")]) : null
			]));
		});
		root.appendChild(el("div", { class: "paa-result-item" }, [el("h4", {}, ["Risk register (" + r.findings.length + ")"]), list]));

		// Obligations
		if (r.obligations.length) {
			// Two columns, so the table fits a phone: role, date and links sit under the title.
			var otbl = el("table", { class: "paa-table" });
			otbl.appendChild(el("tr", {}, ["Obligation", "Status"].map(function (h) { return el("th", {}, [h]); })));
			r.obligations.forEach(function (o) {
				var meta = el("p", { class: "paa-help" }, [o.role + ". Applies from " + o.applies + ". "]);
				meta.appendChild(aipLink("ai-act-digest.html#" + o.art, "Art. " + o.art.replace("art-", "")));
				if (o.row) { meta.appendChild(document.createTextNode(" | ")); meta.appendChild(aipLink("ai-governance-crosswalk.html#cw-" + o.row, "Crosswalk")); }
				otbl.appendChild(el("tr", {}, [el("td", {}, [el("strong", {}, [o.title]), meta]), el("td", {}, [o.status])]));
			});
			root.appendChild(el("div", { class: "paa-result-item" }, [
				el("h4", {}, ["EU AI Act obligations for your role"]), otbl,
				el("p", { class: "paa-help" }, ["Dates follow the Regulation as amended by Regulation (EU) 2026/1744. \"Applies\" means the obligation is listed for your role and risk level with no question on it here; \"Not assessed\" means its question was not answered."])
			]));
		}

		// Impact level
		var t = r.tier;
		var trows = t.parts.map(function (p) { return [p.label, p.points + " of " + p.max]; });
		var tnote = "Raw score " + t.raw + " of " + t.max + " (" + t.pct + " percent): level " + t.scoredLevel + " on the bands I up to 25, II up to 50, III up to 75, IV above." +
			(t.floors.length && t.scoredLevel !== t.level ? " Raised to level " + t.level + " by the floor: " + t.floors.join("; ") + "." : "") +
			(t.missing.length ? " Provisional: not answered, counted as zero: " + t.missing.join(", ") + "." : "") + " " + t.text;
		root.appendChild(el("div", { class: "paa-result-item" }, [
			el("h4", {}, ["Impact level " + t.level]), aipTable(["Factor", "Points"], trows), el("p", { class: "paa-help" }, [tnote])
		]));

		// Framework coverage
		var c = r.coverage;
		function covNote(n) { return n.gap + " with a gap, " + n.ok + " addressed, " + n.na + " not assessed"; }
		root.appendChild(el("div", { class: "paa-result-item" }, [
			el("h4", {}, ["Coverage: NIST AI RMF 1.0 (" + covNote(c.nistCount) + ")"]), aipTable(["Subcategory", "Text", "Status"], c.nist)
		]));
		r.gaiTables.forEach(function (gt) {
			root.appendChild(el("div", { class: "paa-result-item" }, [el("h4", {}, ["Coverage: " + gt.title.replace(/^Coverage against the /, "")]), aipTable(["Item", "Status"], gt.rows)]));
		});
		root.appendChild(el("div", { class: "paa-result-item" }, [
			el("h4", {}, ["Coverage: ISO/IEC 42001, voluntary (" + covNote(c.isoCount) + ")"]), aipTable(["Clause or control", "Title", "Status"], c.iso)
		]));
		if (r.gaiTables.length) {
			root.appendChild(el("div", { class: "paa-result-item" }, [
				el("h4", {}, ["Coverage: Singapore Model AI Governance Framework for Generative AI (" + covNote(c.sgCount) + ")"]), aipTable(["Dimension", "Status"], c.sg)
			]));
		}

		var help = el("p", { class: "paa-help" }, [
			"How to read this. The mapping of questions to framework entries is this tool's own, made for triage. \"Not assessed\" means no question you answered touches that entry; it is not a pass. \"Addressed\" means the questions on it were answered without a finding, not that the framework is met. ISO/IEC 42001 and ISO/IEC 42005 are voluntary standards, cited by number and title only; the Singapore framework is guidance, not law, and its dimensions on safety research and public good are mostly for governments and model developers. The impact level follows the method of the ",
			aipLink(CANADA_AIA_URL, "Canadian Algorithmic Impact Assessment"),
			" with this tool's own factors and weights and no mitigation deduction. Sources: ",
			aipLink(NIST_AI_RMF_URL, "NIST AI RMF 1.0"), ", ",
			aipLink(NIST_AI_600_1_URL, "NIST AI 600-1"), ", ",
			aipLink(ISO_42001_URL, "ISO/IEC 42001"), ", ",
			aipLink(ISO_42005_URL, "ISO/IEC 42005"), ", ",
			aipLink(SG_GENAI_URL, "Singapore Model AI Governance Framework for Generative AI"), ". This is decision support, not a legal determination, a DPIA, a FRIA or a conformity assessment."
		]);
		root.appendChild(help);
	}

	/* =================================================================
	 *  Generic step-based engine
	 * ================================================================= */
	var MODULES = {
		privacy: { id: "privacy", label: "Privacy Assessment", steps: PRIVACY_STEPS, compute: privacyResult,
			intro: "Screen a process end to end: what data, whose, for what purposes, on what lawful basis, with what retention, who it is shared with and where it goes. It gives a risk level and says whether a full DPIA is needed. If it is, it hands straight over." },
		dpia: { id: "dpia", label: "Full DPIA", steps: DPIA_STEPS, compute: dpiaResult,
			intro: "The full assessment that follows when the Privacy Assessment says a DPIA is needed: necessity and proportionality, individual rights, transfers, the harms the processing could cause individuals rated before and after mitigation, and the three feared security events, all plotted on one severity × likelihood matrix." },
		lia: { id: "lia", label: "Legitimate Interest Test", steps: LIA_STEPS, compute: liaResult,
			intro: "The three-part test for relying on legitimate interests: is the interest legitimate, is the processing necessary for it, and do the individual\u2019s interests override it? Weighs both sides and shows the reasoning." },
		ai: { id: "ai", label: "AI Risk Assessment", steps: AI_STEPS, compute: aiResult,
			intro: "An EU AI Act-aligned risk assessment: register the AI system, screen it for prohibited/high-risk status, and check autonomy, data, and governance controls." },
		incident: { id: "incident", label: "Incident & Breach Severity", steps: INCIDENT_STEPS, compute: incidentResult,
			intro: "Record a privacy incident and, where it qualifies as a personal data breach, score its severity using the published ENISA method - SE = (DPC × EI) + CB - with an analysis of what drives the score and what would change it." },
		tpsa: { id: "tpsa", label: "Third-Party Security Assessment", steps: TPSA_STEPS, compute: tpsaResult,
			intro: "A detailed vendor security questionnaire across governance, people, assets, development, access, operations, cryptography, incident response, physical security, continuity and compliance - plus an AI/ML supplement - scored as inherent risk tempered by control maturity, with a full list of gaps to close." },
		fria: { id: "fria", label: "Fundamental Rights Impact Assessment", steps: FRIA_STEPS, compute: friaResult,
			intro: "The EU AI Act Article 27 assessment for deployers of high-risk systems: who has to do one, the process and the people affected, the risks to their rights before and after mitigation, human oversight, complaints, and the link to the DPIA. Can start from a DPIA saved on this device." },
		genai: { id: "genai", label: "Generative AI Risk Assessment", steps: GAI_STEPS, compute: gaiResult,
			intro: "Prompts, data leakage, output handling, agency, supply chain and testing for a generative AI system, with the gaps mapped to the twelve risks of the NIST Generative AI Profile and the OWASP Top 10 for LLM Applications." },
		tia: { id: "tia", label: "Transfer Impact Assessment", steps: TIA_STEPS, compute: tiaResult,
			intro: "The six steps of EDPB Recommendations 01/2020 for a transfer outside the EEA: map the transfer, pick the tool, assess the destination's law and practice, choose supplementary measures, and set a re-evaluation date. Ends in a clear proceed, proceed with measures, or do not transfer." }
	};
	// TC-08: added after the literal so no existing line changes.
	MODULES.aipath = { id: "aipath", label: "AI Assessment Pathway", steps: AIPATH_STEPS, compute: aipathResult,
		intro: "One entry point for assessing an AI system. A shared intake runs once, an impact level from I to IV sets how deep the rest goes, and the generative AI and EU AI Act modules open only when they apply. Ends in one risk register mapped to NIST AI RMF, NIST AI 600-1, ISO/IEC 42001 and the Singapore generative AI framework, the AI Act obligations for your role, and handovers to the DPIA and the FRIA." };

	var state = { moduleId: null, stepIndex: 0, answers: {} };
	// Set right after a JSON restore, read once by renderLanding and cleared -
	// carries the outcome message across the renderLanding() rebuild it triggers.
	var importStatus = null;

	function history() {
		try { return JSON.parse(localStorage.getItem("paa-history") || "[]"); } catch (e) { return []; }
	}
	function saveHistory(entry) {
		try {
			var h = history();
			h.unshift(entry);
			localStorage.setItem("paa-history", JSON.stringify(h.slice(0, 20)));
		} catch (e) { /* ignore */ }
	}

	// Merges restored entries with whatever is already saved on this device,
	// de-duplicating on module + timestamp (the pair a legitimate re-import of
	// the same export would repeat), newest first, capped at the same 20.
	function mergeHistoryEntries(existing, imported) {
		var byKey = {};
		var order = [];
		existing.concat(imported).forEach(function (h) {
			if (!h || typeof h !== "object" || !h.moduleId || !h.date) return;
			var key = h.moduleId + "|" + h.date;
			if (!byKey[key]) order.push(key);
			byKey[key] = h;
		});
		var merged = order.map(function (k) { return byKey[k]; });
		merged.sort(function (x, y) { return new Date(y.date).getTime() - new Date(x.date).getTime(); });
		return merged.slice(0, 20);
	}

	// Reads a previously-downloaded "Download all (JSON)" export back in,
	// merging it into this browser's saved history - the way history survives
	// a browser change, a cleared profile, or moving to a new device.
	function importHistoryFile(file, done) {
		if (!file) { done("No file selected", 0); return; }
		var reader = new FileReader();
		reader.onload = function () {
			var count = 0;
			try {
				var data = JSON.parse(String(reader.result));
				if (!Array.isArray(data)) throw new Error("that file doesn't look like a Privacy & AI Assessment export");
				var valid = data.filter(function (h) { return h && typeof h === "object" && h.moduleId && MODULES[h.moduleId] && h.date; });
				if (!valid.length) throw new Error("no valid assessments were found in that file");
				count = valid.length;
				var merged = mergeHistoryEntries(history(), valid);
				localStorage.setItem("paa-history", JSON.stringify(merged));
			} catch (e) {
				done((e && e.message) || "could not read that file", 0);
				return;
			}
			done(null, count);
		};
		reader.onerror = function () { done("could not read that file", 0); };
		reader.readAsText(file);
	}

	function triggerDownload(content, mime, filename) {
		var blob = new Blob([content], { type: mime });
		var url = URL.createObjectURL(blob);
		var a = el("a", { href: url, download: filename });
		document.body.appendChild(a);
		a.click();
		document.body.removeChild(a);
		setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
	}

	// A short, filesystem-safe stub for filenames: lowercase, non-alphanumerics
	// collapsed to a single hyphen, capped so a long project name doesn't
	// produce an unwieldy filename.
	function slugify(s) {
		return String(s || "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 40) || "assessment";
	}

	// Both the "download everything" buttons on the overview and the
	// "download my answers" button at the end of a single assessment call
	// through here - entries defaults to the full saved history, but a
	// single just-finished assessment (not yet necessarily in localStorage
	// history, e.g. if it couldn't be saved) can be passed directly so the
	// download always reflects exactly what's on screen.
	function downloadEntriesJSON(entries, filenameBase) {
		triggerDownload(JSON.stringify(entries, null, 2), "application/json", filenameBase + "-" + new Date().toISOString().slice(0, 10) + ".json");
	}

	function downloadHistoryJSON() {
		downloadEntriesJSON(history(), "privacy-ai-assessments");
	}

	// Per-module label for every question/note id. Privacy and AI each have
	// their own "name"/"description" questions with different wording, so
	// labels are kept per moduleId rather than merged into one map (a flat
	// merge would let one module's label silently overwrite the other's).
	function fieldLabelsByModule() {
		var byModule = {};
		Object.keys(MODULES).forEach(function (moduleId) {
			byModule[moduleId] = {};
			MODULES[moduleId].steps.forEach(function (step) {
				step.questions.forEach(function (q) {
					byModule[moduleId][q.id] = q.label;
					if (q.note) {
						byModule[moduleId][q.id + "Note"] = typeof q.note.label === "string" ? q.note.label : (q.label + " - detail");
					}
				});
			});
		});
		return byModule;
	}

	function csvCell(v) {
		if (v === undefined || v === null) return "";
		if (Array.isArray(v)) v = v.join("; ");
		v = String(v);
		if (/[",\n]/.test(v)) v = '"' + v.replace(/"/g, '""') + '"';
		return v;
	}

	function downloadEntriesCSV(hist, filenameBase) {
		if (!hist.length) return;
		var byModule = fieldLabelsByModule();

		// "name" is already covered by the leading "Name" column, so it's
		// dropped from the dynamic answer columns. Any other id whose label
		// actually differs between modules (currently just "description")
		// gets a module-scoped column so the two questions never collide;
		// ids that mean the same thing in both modules share one column.
		function labelFor(moduleId, id) { return (byModule[moduleId] || {})[id]; }
		function colKeyFor(moduleId, id) {
			// Collides when two or more modules use this id with different wording.
			var labels = [];
			Object.keys(byModule).forEach(function (m) {
				var l = byModule[m][id];
				if (l && labels.indexOf(l) === -1) labels.push(l);
			});
			return labels.length > 1 ? (id + "::" + moduleId) : id;
		}

		var keyOrder = []; // ordered list of {col, moduleId, id}
		var seenCols = {};
		hist.forEach(function (h) {
			Object.keys(h.answers || {}).forEach(function (id) {
				if (id === "name") return;
				var col = colKeyFor(h.moduleId, id);
				if (!seenCols[col]) {
					seenCols[col] = true;
					keyOrder.push({ col: col, moduleId: h.moduleId, id: id });
				}
			});
		});

		var header = ["Name", "Module", "Date", "Result"]
			.concat(keyOrder.map(function (e) {
				var label = labelFor(e.moduleId, e.id) || e.id;
				return e.col.indexOf("::") !== -1 ? (MODULES[e.moduleId].label + ": " + label) : label;
			}))
			.concat(["Risk factors"]);
		var rows = [header];

		hist.forEach(function (h) {
			var row = [
				h.name || "",
				MODULES[h.moduleId] ? MODULES[h.moduleId].label : h.moduleId,
				new Date(h.date).toLocaleString(),
				h.resultLabel || ""
			];
			keyOrder.forEach(function (e) {
				row.push(e.moduleId === h.moduleId ? (h.answers || {})[e.id] : "");
			});
			var factors = ((h.result && h.result.factors) || []).map(function (f) { return f.title + ": " + f.detail; }).join(" | ");
			row.push(factors);
			rows.push(row);
		});

		var csv = "﻿" + rows.map(function (r) { return r.map(csvCell).join(","); }).join("\r\n");
		triggerDownload(csv, "text/csv;charset=utf-8;", filenameBase + "-" + new Date().toISOString().slice(0, 10) + ".csv");
	}

	function downloadHistoryCSV() {
		downloadEntriesCSV(history(), "privacy-ai-assessments");
	}

	var root = document.getElementById("paa-app");

	/* Every view change rebuilds #paa-app from scratch. Without this the page
	 * keeps whatever scroll offset it had, so stepping from a long question set
	 * to a short one drops the reader below the tool entirely, down in the
	 * advice sections at the foot of the page. Put them at the top of whatever
	 * just rendered, clear of the sticky site header. */
	function scrollToTool() {
		if (!root) return;
		var gap = 14;
		var header = document.getElementById("header");
		if (header && window.getComputedStyle(header).position === "sticky") {
			gap += header.getBoundingClientRect().height;
		}
		var y = root.getBoundingClientRect().top + window.pageYOffset - gap;
		if (y < 0) y = 0;
		var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
		try {
			window.scrollTo({ top: y, behavior: reduce ? "auto" : "smooth" });
		} catch (e) {
			window.scrollTo(0, y);
		}
	}

	/* Returning to the landing page from inside a tool should also put the
	 * reader at the top of it. The very first render on page load must not, or
	 * arriving at the page would scroll past its introduction. */
	function goLanding() {
		renderLanding();
		scrollToTool();
	}

	function el(tag, attrs, children) {
		var e = document.createElement(tag);
		attrs = attrs || {};
		for (var k in attrs) {
			if (k === "class") e.className = attrs[k];
			else if (k === "html") e.innerHTML = attrs[k];
			else e.setAttribute(k, attrs[k]);
		}
		(children || []).forEach(function (c) {
			if (c) e.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
		});
		return e;
	}

	// Escape hatch shown at the top of every module's questions and results:
	// a way back to the overview plus one-click links to every other tool,
	// for whoever started the wrong assessment and wants a different one
	// without losing their place entirely.
	function renderModuleSwitchHeader(mod) {
		var wrap = el("div", { class: "paa-module-switch" });

		var back = el("button", { class: "button alt" }, ["← Back to overview"]);
		back.addEventListener("click", goLanding);
		wrap.appendChild(el("div", { class: "paa-nav" }, [back]));

		wrap.appendChild(el("h2", { class: "paa-module-title" }, [mod.label]));

		var switchTools = el("div", { class: "paa-switch-tools" }, [
			el("span", { class: "paa-switch-label" }, ["Picked the wrong one? Switch to:"])
		]);
		Object.keys(MODULES).forEach(function (id) {
			if (id === mod.id) return;
			var other = MODULES[id];
			var btn = el("button", { class: "button" }, [other.label]);
			btn.addEventListener("click", function () { startModule(id); });
			switchTools.appendChild(btn);
		});
		wrap.appendChild(switchTools);

		return wrap;
	}

	function visibleSteps(mod) {
		return mod.steps.filter(function (s) { return !s.visibleIf || s.visibleIf(state.answers); });
	}
	function visibleQuestions(step) {
		return step.questions.filter(function (q) { return !q.visibleIf || q.visibleIf(state.answers); });
	}

	function renderLanding() {
		root.innerHTML = "";
		root.className = "";
		var grid = el("div", { class: "paa-grid" });
		Object.keys(MODULES).forEach(function (id) {
			var mod = MODULES[id];
			var card = el("div", { class: "paa-card" }, [
				el("h3", {}, [mod.label]),
				el("p", {}, [mod.intro]),
				el("button", { class: "button paa-start", "data-module": id }, ["Start assessment"])
			]);
			grid.appendChild(card);
		});
		var restoreInput = el("input", { type: "file", accept: "application/json,.json", class: "paa-restore-input" });
		restoreInput.style.display = "none";
		var restoreBtn = el("button", { type: "button", class: "button alt paa-restore-btn" }, ["Restore from file (JSON)"]);
		root.appendChild(el("div", { class: "paa-intro" }, [
			el("p", {}, ["Everything runs in your browser only - nothing is submitted anywhere. Past assessments on this device are listed below so you can track them over time."]),
			el("div", { class: "paa-restore-row" }, [
				restoreBtn, restoreInput,
				el("span", { class: "paa-help" }, ["Switched browsers, cleared your data, or moved to a new device? Restore a previously downloaded JSON export here - it merges with anything already saved on this device."])
			])
		]));
		root.appendChild(grid);

		if (importStatus) {
			root.appendChild(el("p", { class: "paa-import-status" + (importStatus.ok ? " ok" : " error") }, [importStatus.message]));
			importStatus = null;
		}

		var hist = history();
		if (hist.length) {
			var histHead = el("div", { class: "paa-hist-head" }, [
				el("h3", {}, ["Recent assessments"]),
				el("div", { class: "paa-download-group" }, [
					el("button", { class: "button alt paa-download-json" }, ["Download all (JSON)"]),
					el("button", { class: "button alt paa-download-csv" }, ["Download all (CSV)"])
				])
			]);
			root.appendChild(histHead);
			root.appendChild(el("p", { class: "paa-help" }, ["Includes every question, answer, and comment you entered for each saved assessment - kept only in this browser, in full, until you clear it."]));
			var table = el("table", { class: "paa-table" });
			hist.forEach(function (h) {
				table.appendChild(el("tr", {}, [
					el("td", {}, [h.name || "(untitled)"]),
					el("td", {}, [MODULES[h.moduleId] ? MODULES[h.moduleId].label : h.moduleId]),
					el("td", {}, [new Date(h.date).toLocaleDateString()]),
					el("td", {}, [h.resultLabel])
				]));
			});
			root.appendChild(table);
		}

		root.querySelectorAll(".paa-start").forEach(function (btn) {
			btn.addEventListener("click", function () { startModule(btn.getAttribute("data-module")); });
		});
		var dlJsonBtn = root.querySelector(".paa-download-json");
		if (dlJsonBtn) dlJsonBtn.addEventListener("click", downloadHistoryJSON);
		var dlCsvBtn = root.querySelector(".paa-download-csv");
		if (dlCsvBtn) dlCsvBtn.addEventListener("click", downloadHistoryCSV);

		restoreBtn.addEventListener("click", function () { restoreInput.click(); });
		restoreInput.addEventListener("change", function () {
			var file = restoreInput.files && restoreInput.files[0];
			if (!file) return;
			importHistoryFile(file, function (error, count) {
				importStatus = error
					? { ok: false, message: "Could not restore that file: " + error }
					: { ok: true, message: "Restored " + count + " assessment" + (count === 1 ? "" : "s") + " from the file." };
				goLanding();
			});
		});
	}

	function startModule(id, seed) {
		if (id === "fria" && seed === undefined && renderFriaSeedChooser()) return;
		state.moduleId = id;
		state.stepIndex = 0;
		state.answers = seed || {};
		renderStep();
		scrollToTool();
	}

	/* Carries what the Privacy Assessment already established into the full DPIA, so
	 * the assessor doesn't retype it - including pre-ticking the Art. 35(3)
	 * criteria those answers already imply. */
	function seedLiaFromPrivacyAssessment(a) {
		var seed = {
			name: a.name || "",
			specialCategories: computeSpecialCategory(a) ? "Yes" : "No",
			dataNature: (a.dataCategories || []).join("; "),
			notice: a.privacyNotice === "Yes" ? "Yes" : (a.privacyNotice === "No" ? "No" : ""),
			noticeNote: a.privacyNoticeNote || ""
		};
		var purposes = (a.purposes || []).filter(function (p) { return p !== "Other"; });
		if (a.purposesNote) purposes = purposes.concat([a.purposesNote]);
		if (purposes.length) seed.purpose = purposes.join("; ");
		// Employees and candidates carry an inherent imbalance, which the
		// Privacy Assessment already asked about.
		var vuln = a.vulnerableTypes || [];
		if (vuln.indexOf("Employees and other staff members") !== -1) {
			seed.connection = "Employee";
			seed.imbalance = "Yes";
		}
		if (a.rightsObject === "No") seed.objection = "No";
		return seed;
	}

	function seedDpiaFromPrivacyAssessment(a) {
		var seed = {
			name: a.name || "",
			description: a.description || "",
			changeType: a.changeType || "",
			goLiveDate: a.goLiveDate || "",
			countries: (a.countries || []).slice(),
			countriesNote: a.countriesNote || "",
			businessArea: a.area || "",
			businessAreaNote: a.areaNote || "",
			// The Privacy Assessment asks these in the same vocabulary, so they
			// transfer as answers rather than being re-derived.
			dpiaTriggers: (a.dpiaTriggers || []).slice(),
			legalBasis: (a.legalGrounds || []).slice(),
			specialCategory: computeSpecialCategory(a) ? "Yes" : "No",
			retentionDefined: a.retentionDefined || "",
			retentionDefinedNote: a.retentionDefinedNote || a.purposeRetention || "",
			noticeInPlace: a.privacyNotice === "Yes" ? "Yes" : (a.privacyNotice === "No" ? "No" : ""),
			noticeInPlaceNote: a.privacyNoticeNote || "",
			assets: a.systemsAssets || "",
			processorsInvolved: a.processorsInvolved || (a.thirdPartySharing === "Yes" ? "Yes" : ""),
			processorsInvolvedNote: a.processorsInvolvedNote || a.thirdPartySharingNote || "",
			transfersOutside: (a.transfersOutside === "Yes" || a.transfersOutside === "No" || a.transfersOutside === "Not sure") ? a.transfersOutside : "",
			controlsInPlace: (a.controlsInPlace || []).slice()
		};

		// Only the first Art. 9 condition carries over - the DPIA asks for one.
		if ((a.specialCategoryGrounds || []).length) seed.art9Condition = a.specialCategoryGrounds[0];

		// Map the Privacy Assessment's safeguard list onto the DPIA's shorter one.
		var SAFEGUARD_MAP = {
			"Adequacy decision": "Adequacy decision",
			"EU-US Data Privacy Framework (certified US recipient)": "EU-US Data Privacy Framework",
			"Standard contractual clauses (controller to processor)": "Standard contractual clauses",
			"Standard contractual clauses (controller to controller)": "Standard contractual clauses",
			"Binding corporate rules": "Binding corporate rules",
			"Derogation for a specific situation": "Derogation for a specific situation",
			"None identified yet": "None identified yet"
		};
		var mechanisms = [];
		(a.transferSafeguards || []).forEach(function (s) {
			var m = SAFEGUARD_MAP[s];
			if (m && mechanisms.indexOf(m) === -1) mechanisms.push(m);
		});
		if (mechanisms.length) seed.transferMechanism = mechanisms;

		var purposeText = a.purposeRetention || "";
		var purposes = (a.purposes || []).filter(function (p) { return p !== "Other"; });
		if (a.purposesNote) purposes = purposes.concat([a.purposesNote]);
		if (purposes.length) {
			purposeText = purposes.join("; ") + (purposeText ? "\n\n" + purposeText : "");
		}
		if (purposeText) seed.purposes = purposeText;

		return seed;
	}

	/* Optional free-text elaboration shown under a question once it's answered
	 * in a way that makes detail useful (e.g. "how long" once retention is
	 * confirmed, "which parties" once third-party sharing is confirmed).
	 * q.note = { label: string|fn(value), placeholder?: string, visibleIf?: fn(value, answers) } */
	function noteFieldFor(q) {
		var note = q.note;
		if (!note) return null;
		var value = state.answers[q.id];
		var visible = note.visibleIf ? note.visibleIf(value, state.answers) : !!value;
		if (!visible) return null;
		var key = q.id + "Note";
		var label = typeof note.label === "function" ? note.label(value) : note.label;
		var noteWrap = el("div", { class: "paa-note" });
		noteWrap.appendChild(el("p", { class: "paa-note-label" }, [label]));
		var ta = el("textarea", { placeholder: note.placeholder || "Optional - add detail" });
		ta.value = state.answers[key] || "";
		ta.addEventListener("input", function () { state.answers[key] = ta.value; });
		noteWrap.appendChild(ta);
		return noteWrap;
	}

	function fieldFor(q, onAnswerChange) {
		var wrap = el("div", { class: "paa-field", "data-qid": q.id });
		wrap.appendChild(el("p", {}, [q.label]));

		if (q.type === "text") {
			var input = el("input", { type: "text" });
			input.value = state.answers[q.id] || "";
			input.addEventListener("input", function () { state.answers[q.id] = input.value; });
			wrap.appendChild(input);
		} else if (q.type === "date") {
			// Native date input so the browser supplies its own calendar picker.
			var dateInput = el("input", { type: "date" });
			dateInput.value = state.answers[q.id] || "";
			dateInput.addEventListener("input", function () { state.answers[q.id] = dateInput.value; });
			wrap.appendChild(dateInput);
		} else if (q.type === "textarea") {
			var ta = el("textarea", q.placeholder ? { placeholder: q.placeholder } : {});
			ta.value = state.answers[q.id] || "";
			ta.addEventListener("input", function () { state.answers[q.id] = ta.value; });
			wrap.appendChild(ta);
		} else if (q.type === "select") {
			var sel = el("select", {});
			sel.appendChild(el("option", { value: "" }, ["Select…"]));
			q.options.forEach(function (opt) {
				var o = el("option", { value: opt }, [opt]);
				if (state.answers[q.id] === opt) o.setAttribute("selected", "selected");
				sel.appendChild(o);
			});
			sel.addEventListener("change", function () {
				state.answers[q.id] = sel.value;
				if (onAnswerChange) onAnswerChange();
			});
			wrap.appendChild(sel);
		} else if (q.type === "yesno") {
			var group = el("div", { class: "paa-scale" });
			["Yes", "No"].forEach(function (opt) {
				var selected = state.answers[q.id] === opt;
				var btn = el("button", { type: "button", class: "paa-scale-opt" + (selected ? " is-selected" : "") }, [opt]);
				btn.addEventListener("click", function () {
					state.answers[q.id] = opt;
					group.querySelectorAll(".paa-scale-opt").forEach(function (b) { b.classList.remove("is-selected"); });
					btn.classList.add("is-selected");
					if (onAnswerChange) onAnswerChange();
				});
				group.appendChild(btn);
			});
			wrap.appendChild(group);
		} else if (q.type === "multiselect") {
			// Custom checkbox rendering: the site's global stylesheet expects
			// "input + label" siblings with a Font-Awesome check icon, which
			// doesn't apply to our "label wraps input" markup and leaves the
			// native checkbox invisible (0 opacity, no visible replacement).
			// So we hide the native input (kept for accessibility/semantics)
			// and draw our own checkbox glyph that reflects state on rebuild.
			// A long option list (e.g. the country/region picker) gets a filter
			// box and a scrollable, capped-height list so the page doesn't turn
			// into one giant checklist - the filter only hides/shows labels,
			// it never touches the answer array.
			var isLong = q.options.length > 15;
			var list = el("div", { class: "paa-checklist" + (isLong ? " paa-checklist-scroll" : "") });
			var current = state.answers[q.id] || [];
			if (isLong) {
				var filter = el("input", { type: "text", class: "paa-checklist-filter", placeholder: "Filter " + q.options.length + " options…" });
				filter.addEventListener("input", function () {
					var term = filter.value.trim().toLowerCase();
					list.querySelectorAll("label").forEach(function (lbl) {
						var text = lbl.textContent.toLowerCase();
						lbl.style.display = (!term || text.indexOf(term) !== -1) ? "" : "none";
					});
				});
				wrap.appendChild(filter);
			}
			q.options.forEach(function (opt) {
				var checked = current.indexOf(opt) !== -1;
				var cb = el("input", { type: "checkbox", class: "paa-sr-checkbox" });
				cb.checked = checked;
				cb.addEventListener("change", function () {
					var arr = state.answers[q.id] || [];
					if (cb.checked) { if (arr.indexOf(opt) === -1) arr.push(opt); }
					else { arr = arr.filter(function (x) { return x !== opt; }); }
					state.answers[q.id] = arr;
					box.className = "paa-check-box" + (cb.checked ? " is-selected" : "");
					box.textContent = cb.checked ? "✓" : "";
					label.className = cb.checked ? "is-selected" : "";
					if (onAnswerChange) onAnswerChange();
				});
				var box = el("span", { class: "paa-check-box" + (checked ? " is-selected" : "") }, [checked ? "✓" : ""]);
				var label = el("label", { class: checked ? "is-selected" : "" }, [cb, box, document.createTextNode(opt)]);
				list.appendChild(label);
			});
			wrap.appendChild(list);
		}

		var noteEl = noteFieldFor(q);
		if (noteEl) wrap.appendChild(noteEl);

		return wrap;
	}

	/* The step rail: every step of the current module listed by name, so an
	 * assessor can jump straight to one instead of pressing Back or Next through
	 * everything in between. Built from visibleSteps, so a step an earlier answer
	 * has not opened up yet never appears. Nothing has to be answered to move on,
	 * so every step listed is reachable in either direction. */
	function buildStepRail(steps) {
		var rail = el("nav", { class: "paa-rail", "aria-label": "Assessment steps" });
		rail.appendChild(el("p", { class: "paa-rail-head" }, ["Steps"]));

		var list = el("ol", { class: "paa-rail-list" });
		steps.forEach(function (s, i) {
			var cls = "paa-rail-item";
			if (i === state.stepIndex) cls += " is-current";
			else if (i < state.stepIndex) cls += " is-done";

			var btn = el("button", {
				type: "button",
				class: cls,
				title: "Step " + (i + 1) + ": " + s.title,
				"aria-label": "Step " + (i + 1) + ": " + s.title
			}, [
				el("span", { class: "paa-rail-num" }, [String(i + 1)]),
				el("span", { class: "paa-rail-title" }, [s.title])
			]);

			if (i === state.stepIndex) {
				btn.setAttribute("aria-current", "step");
			} else {
				btn.addEventListener("click", function () {
					state.stepIndex = i;
					renderStep();
					scrollToTool();
				});
			}

			list.appendChild(el("li", {}, [btn]));
		});

		rail.appendChild(list);
		return rail;
	}

	function renderStep() {
		var mod = MODULES[state.moduleId];
		var steps = visibleSteps(mod);
		if (state.stepIndex >= steps.length) { finishModule(); return; }
		var step = steps[state.stepIndex];

		root.innerHTML = "";
		/* Widens the container so the rail sits beside the questions rather than
		 * eating into their reading measure. Cleared again by the landing page
		 * and the results, which have no rail and read better narrow. */
		root.className = "paa-wide";
		root.appendChild(renderModuleSwitchHeader(mod));

		/* Two columns on a wide screen: a rail down the left listing every step by
		 * name, and the current step on the right. Below the layout breakpoint the
		 * same rail turns into a compact numbered strip above the questions, so it
		 * costs almost no height on a phone. */
		var layout = el("div", { class: "paa-layout" });
		var main = el("div", { class: "paa-main" });
		var railEl = steps.length > 1 ? buildStepRail(steps) : null;
		if (railEl) layout.appendChild(railEl);
		layout.appendChild(main);
		root.appendChild(layout);

		var bar = el("div", { class: "paa-progress-bar" });
		main.appendChild(el("div", { class: "paa-progress" }, [bar]));
		// Some steps only appear once an earlier answer opens them up, so the
		// total is "up to N" until every step in the module is in play -
		// otherwise the count jumps (e.g. "1 of 2" then "3 of 11").
		// Some steps only appear once an earlier answer opens them up, so the
		// total is "up to N" until every step in the module is in play -
		// otherwise the count jumps (e.g. "1 of 2" then "3 of 11").
		function stepCountLabel() {
			var total = steps.length === mod.steps.length ? String(steps.length) : ("up to " + mod.steps.length);
			return "Step " + (state.stepIndex + 1) + " of " + total + " - " + mod.label;
		}
		function progressWidth() {
			return Math.round((state.stepIndex / steps.length) * 100) + "%";
		}
		function nextLabel() {
			return state.stepIndex === steps.length - 1 ? "See results" : "Next";
		}

		bar.style.width = progressWidth();
		var stepLabel = el("p", { class: "paa-step" }, [stepCountLabel()]);
		main.appendChild(stepLabel);
		main.appendChild(el("h3", {}, [step.title]));
		if (step.intro) main.appendChild(el("p", { class: "paa-step-intro" }, [step.intro]));

		// Where a step leans on someone else's published method, link out to it
		// so the assessor can read the source rather than take this tool's word
		// for it. step.sources is [{ label, url }].
		if (step.sources && step.sources.length) {
			var srcP = el("p", { class: "paa-step-sources" }, ["Read the source: "]);
			step.sources.forEach(function (src, i) {
				if (i) srcP.appendChild(document.createTextNode(" | "));
				srcP.appendChild(el("a", {
					href: src.url, target: "_blank", rel: "noopener noreferrer"
				}, [src.label]));
			});
			main.appendChild(srcP);
		}

		var qlist = el("div", { class: "paa-questions" });
		/* Rebuilding the list is what makes conditional questions and their note
		 * boxes appear and disappear, but it also throws away the filter text and
		 * scroll position of a long picker such as the country list. Carry those
		 * across, keyed by question id, so ticking a country does not send the
		 * reader back to the top of 200 options with the filter cleared. */
		function pickerState() {
			var keep = {};
			qlist.querySelectorAll(".paa-field[data-qid]").forEach(function (f) {
				var flt = f.querySelector(".paa-checklist-filter");
				var lst = f.querySelector(".paa-checklist");
				if (flt || lst) {
					keep[f.getAttribute("data-qid")] = {
						filter: flt ? flt.value : "",
						scroll: lst ? lst.scrollTop : 0
					};
				}
			});
			return keep;
		}

		function restorePickerState(keep) {
			qlist.querySelectorAll(".paa-field[data-qid]").forEach(function (f) {
				var saved = keep[f.getAttribute("data-qid")];
				if (!saved) return;

				var flt = f.querySelector(".paa-checklist-filter");
				if (flt && saved.filter) {
					flt.value = saved.filter;
					var term = saved.filter.trim().toLowerCase();
					f.querySelectorAll(".paa-checklist label").forEach(function (lbl) {
						lbl.style.display = (!term || lbl.textContent.toLowerCase().indexOf(term) !== -1) ? "" : "none";
					});
				}

				var lst = f.querySelector(".paa-checklist");
				if (lst) lst.scrollTop = saved.scroll;
			});
		}

		function refreshQuestions() {
			var keep = pickerState();
			qlist.innerHTML = "";
			visibleQuestions(step).forEach(function (q) {
				qlist.appendChild(el("div", { class: "paa-question" }, [fieldFor(q, onAnswerChanged)]));
			});
			restorePickerState(keep);
		}

		/* An answer can open up later steps or close them down again, so the step
		 * count, the progress bar, the rail and the Next button all have to be
		 * recomputed when one changes. Without this, answering "yes" on a screening
		 * step left the button reading "See results" even though that answer had
		 * just added nine more steps, and the rail still listed only the two steps
		 * that were in play before. */
		function refreshChrome() {
			steps = visibleSteps(mod);

			var at = steps.indexOf(step);
			if (at === -1) {
				// This step is itself no longer in play, so there is nothing to
				// patch up: rebuild from whatever now sits at this position.
				if (state.stepIndex >= steps.length) state.stepIndex = Math.max(0, steps.length - 1);
				renderStep();
				return;
			}
			state.stepIndex = at;

			bar.style.width = progressWidth();
			stepLabel.textContent = stepCountLabel();
			next.textContent = nextLabel();

			var fresh = steps.length > 1 ? buildStepRail(steps) : null;
			if (railEl && fresh) { layout.replaceChild(fresh, railEl); railEl = fresh; }
			else if (railEl && !fresh) { layout.removeChild(railEl); railEl = null; }
			else if (!railEl && fresh) { layout.insertBefore(fresh, main); railEl = fresh; }
		}

		function onAnswerChanged() {
			refreshQuestions();
			refreshChrome();
		}

		refreshQuestions();
		main.appendChild(qlist);

		var nav = el("div", { class: "paa-nav actions" });
		if (state.stepIndex > 0) {
			var back = el("button", { class: "button alt" }, ["Back"]);
			back.addEventListener("click", function () { state.stepIndex--; renderStep(); scrollToTool(); });
			nav.appendChild(back);
		} else {
			var cancel = el("button", { class: "button alt" }, ["Cancel"]);
			cancel.addEventListener("click", goLanding);
			nav.appendChild(cancel);
		}
		var next = el("button", { class: "button" }, [nextLabel()]);
		next.addEventListener("click", function () {
			state.stepIndex++;
			renderStep();
			scrollToTool();
		});
		nav.appendChild(next);
		main.appendChild(nav);
	}

	function badgeClass(level) {
		if (level === "Prohibited") return "paa-badge-prohibited";
		if (level === "High") return "paa-badge-high";
		if (level === "Medium" || level === "Limited" || level === "Unresolved") return "paa-badge-medium";
		if (level === "Not Applicable") return "paa-badge-na";
		return "paa-badge-low";
	}

	function renderFactors(factors) {
		if (!factors.length) return el("p", { class: "paa-no-factors" }, ["No specific risk factors identified from your answers."]);
		var list = el("div", {});
		factors.forEach(function (f) {
			list.appendChild(el("div", { class: "paa-factor sev-" + f.severity }, [
				el("p", {}, [el("strong", {}, [f.title + ": "]), f.detail])
			]));
		});
		return list;
	}

	/* Severity band meter: a segmented track (Low / Medium / High / Very High)
	 * with a marker showing where this score lands. Scale runs 0-6, the
	 * theoretical maximum of (DPC 4 x EI 1) + CB 2 (0.5 each for
	 * confidentiality, integrity and availability, plus 0.5 for malicious intent). */
	function renderSeverityMeter(se) {
		var MAX = 6;
		var bands = [
			{ label: "Low", from: 0, to: 2, key: "low" },
			{ label: "Medium", from: 2, to: 3, key: "medium" },
			{ label: "High", from: 3, to: 4, key: "high" },
			{ label: "Very High", from: 4, to: MAX, key: "veryhigh" }
		];
		var track = el("div", { class: "paa-meter-track" });
		bands.forEach(function (b) {
			var seg = el("div", { class: "paa-meter-seg sev-" + b.key, style: "flex-grow:" + (b.to - b.from) });
			seg.appendChild(el("span", { class: "paa-meter-seg-label" }, [b.label]));
			track.appendChild(seg);
		});
		var pct = Math.max(0, Math.min(1, se / MAX)) * 100;
		var marker = el("div", { class: "paa-meter-marker", style: "left:" + pct + "%" });
		marker.appendChild(el("span", { class: "paa-meter-marker-value" }, [fmt(se)]));
		var wrap = el("div", { class: "paa-meter" }, [track, marker]);
		// Ticks sit at their true proportional position, not evenly spaced -
		// the bands are unequal widths (0-2, 2-3, 3-4, 4-6).
		var scale = el("div", { class: "paa-meter-scale" });
		[0, 2, 3, 4, MAX].forEach(function (v) {
			var align = v === 0 ? "left:0" : (v === MAX ? "right:0" : "left:" + ((v / MAX) * 100) + "%;transform:translateX(-50%)");
			scale.appendChild(el("span", { class: "paa-meter-tick", style: align }, [String(v)]));
		});
		return el("div", { class: "paa-meter-wrap" }, [wrap, scale]);
	}

	function statTile(label, value, sub) {
		return el("div", { class: "paa-stat" }, [
			el("div", { class: "paa-stat-label" }, [label]),
			el("div", { class: "paa-stat-value" }, [value]),
			sub ? el("div", { class: "paa-stat-sub" }, [sub]) : null
		]);
	}

	function renderIncidentResult(r) {
		if (r.na) {
			root.appendChild(el("div", { class: "paa-result-head" }, [
				el("span", { class: "paa-badge paa-badge-na" }, ["No breach - not scored"])
			]));
			root.appendChild(el("div", { class: "paa-result-item" }, [renderFactors(r.factors)]));
			return;
		}

		// Hero figure + band
		root.appendChild(el("div", { class: "paa-hero" }, [
			el("div", { class: "paa-hero-figure sev-" + r.band.key }, [fmt(r.se)]),
			el("div", { class: "paa-hero-side" }, [
				el("div", { class: "paa-hero-label" }, ["Severity score (SE)"]),
				el("span", { class: "paa-badge " + badgeClass(r.band.label === "Very High" ? "Prohibited" : r.band.label) }, [r.band.label + " severity"]),
				el("p", { class: "paa-hero-meaning" }, [r.band.meaning])
			])
		]));

		root.appendChild(renderSeverityMeter(r.se));

		// Notification outcome
		var notif = r.band.dpa
			? (r.band.subjects ? "Notify the supervisory authority and the affected individuals" : "Notify the supervisory authority")
			: "No notification indicated by the score";
		root.appendChild(el("div", { class: "paa-callout sev-" + (r.band.dpa ? (r.band.subjects ? "high" : "medium") : "low") }, [
			el("strong", {}, ["Indicated action: "]), notif
		]));

		// Component breakdown + formula
		root.appendChild(el("div", { class: "paa-result-item" }, [
			el("h4", {}, ["How the score was calculated"]),
			el("div", { class: "paa-stats" }, [
				statTile("Data processing context (DPC)", fmt(r.dpc),
					r.dpcDriver ? ("set by " + r.dpcDriver.name.toLowerCase()) : "no data category selected"),
				statTile("Ease of identification (EI)", fmt(r.ei),
					r.eiDriver ? ("set by " + r.eiDriver.name.toLowerCase()) : "defaulted to the 0.25 floor"),
				statTile("Circumstances of breach (CB)", fmt(r.cb),
					r.cbParts.length ? (r.cbParts.length + (r.cbParts.length === 1 ? " factor" : " factors")) : "no aggravating circumstances")
			]),
			el("p", { class: "paa-formula" }, ["SE = (DPC " + fmt(r.dpc) + " × EI " + fmt(r.ei) + ") + CB " + fmt(r.cb) + " = " + fmt(r.se)])
		]));

		// DPC composition detail
		var detail = [];
		if (r.dpcDriver) {
			detail.push(el("li", {}, [el("strong", {}, [r.dpcDriver.name + " - " + fmt(r.dpcDriver.score) + ": "]), r.dpcDriver.statement]));
		}
		if (r.aggravating) detail.push(el("li", {}, [el("strong", {}, ["Aggravating factors - +" + fmt(r.aggravating * 0.5) + ": "]), r.aggravating + " selected" + (r.dpcCapped ? " (the data processing context is capped at 4.00, so part of this uplift does not change the score)" : "")]));
		if (r.mitigating) detail.push(el("li", {}, [el("strong", {}, ["Mitigating factors - −" + fmt(r.mitigating * 0.5) + ": "]), r.mitigating + " selected"]));
		if (r.eiDriver) detail.push(el("li", {}, [el("strong", {}, ["Ease of identification - " + fmt(r.eiDriver.score) + ": "]), r.eiDriver.statement]));
		r.cbParts.forEach(function (p) {
			detail.push(el("li", {}, [el("strong", {}, [p.name + " - +" + fmt(p.score) + ": "]), p.statement]));
		});
		if (detail.length) {
			var ul = el("ul", { class: "paa-breakdown" });
			detail.forEach(function (li) { ul.appendChild(li); });
			root.appendChild(el("div", { class: "paa-result-item" }, [el("h4", {}, ["What went into it"]), ul]));
		}

		// Sensitivity: distance to the neighbouring bands
		var sens = [];
		var upper = r.se < 2 ? 2 : (r.se < 3 ? 3 : (r.se < 4 ? 4 : null));
		var lower = r.se >= 4 ? 4 : (r.se >= 3 ? 3 : (r.se >= 2 ? 2 : null));
		if (upper !== null) {
			sens.push("It would take " + fmt(upper - r.se) + " more points to reach the " + severityBand(upper).label + " band.");
		}
		if (lower !== null) {
			var margin = r.se - lower;
			sens.push(margin <= 0.5
				? ("It sits only " + fmt(margin) + " above the " + severityBand(lower).label + " threshold, so a small change in any component could move it down a band.")
				: ("It is " + fmt(margin) + " clear of the " + severityBand(lower).label + " threshold, so the band is not borderline."));
		}
		if (r.ei < 1 && r.dpc > 0) {
			sens.push("If the individuals had been directly identifiable (EI 1 instead of " + fmt(r.ei) + "), the score would be " + fmt((r.dpc * 1) + r.cb) + ".");
		}
		if (r.cb > 0) {
			sens.push("If none of the aggravating circumstances applied (CB 0 instead of " + fmt(r.cb) + "), the score would be " + fmt(r.dpc * r.ei) + ".");
		}
		if (sens.length) {
			var sl = el("ul", { class: "paa-breakdown" });
			sens.forEach(function (s) { sl.appendChild(el("li", {}, [s])); });
			root.appendChild(el("div", { class: "paa-result-item" }, [el("h4", {}, ["How sensitive the result is"]), sl]));
		}

		renderCrossCheck(r);

		root.appendChild(el("div", { class: "paa-result-item" }, [
			el("h4", {}, ["Analysis & next steps"]),
			renderFactors(r.factors)
		]));

		root.appendChild(el("p", { class: "paa-help" }, ["Scoring follows the published ENISA methodology for assessing the severity of personal data breaches. It is decision support for a trained assessor, not a substitute for legal advice or for your supervisory authority's own guidance - several authorities publish their own criteria and thresholds."]));
	}

	/* Optional cross-check panel: the AEPD volume x type x impact score and/or
	 * the matched EDPB published example, shown only for whichever the
	 * assessor actually answered. Neither changes the ENISA score above -
	 * they are independent published methods shown side by side with it. */
	function renderCrossCheck(r) {
		var hasAepd = r.aepd && r.aepd.scored;
		var hasEdpb = !!r.edpb;
		if (!hasAepd && !hasEdpb) return;

		var body = [];
		if (hasAepd) {
			var a = r.aepd;
			var aepdOutcome = a.notifySubjects ? "Notify the supervisory authority and individuals"
				: (a.notifyAuthority ? "Notify the supervisory authority" : "No notification indicated");
			body.push(el("div", {}, [
				el("p", {}, [el("strong", {}, ["AEPD method (volume × type × impact): "])]),
				el("div", { class: "paa-stats" }, [
					statTile("Volume (V)", String(a.volume)),
					statTile("Type of data (T)", String(a.type)),
					statTile("Impact (I)", String(a.impact)),
					statTile("Score V×T×I", String(a.score), "threshold " + a.threshold + " of 3")
				]),
				el("p", { class: "paa-callout sev-" + (a.notifySubjects ? "high" : (a.notifyAuthority ? "medium" : "low")) }, [
					el("strong", {}, ["Indicated: "]), aepdOutcome
				])
			]));
		}
		if (hasEdpb) {
			var e = r.edpb;
			body.push(el("div", {}, [
				el("p", {}, [
					el("strong", {}, ["EDPB published example: "]), e.label
				]),
				el("p", { class: "paa-callout sev-" + (e.outcome === "high" ? "high" : (e.outcome === "medium" ? "medium" : (e.outcome === "low" ? "low" : "medium"))) }, [
					EDPB_OUTCOME_TEXT[e.outcome]
				]),
				el("p", { class: "paa-help" }, [
					"That is the EDPB's conclusion on its own worked example, summarised here. ",
					el("a", { href: EDPB_SOURCE_URL, target: "_blank", rel: "noopener noreferrer" },
						["Read the case in full in Guidelines 01/2021"]),
					", where each example sets out the facts, the risk assessment and the notification decision."
				])
			]));
		}

		root.appendChild(el("div", { class: "paa-result-item paa-crosscheck" }, [
			el("h4", {}, ["Cross-check against other published methods"]),
			el("p", { class: "paa-help" }, ["The ENISA score above is this tool's primary result. This is shown alongside it, not instead of it."])
		].concat(body)));
	}

	var LEVEL_KEY = { "Low": "low", "Medium": "medium", "High": "high", "Very High": "veryhigh" };

	/* CNIL-style 4x4 risk matrix: likelihood across, severity up.
	 * Each scored feared event is placed in its cell, marked by letter and
	 * named in the legend so identity never depends on colour alone. */
	function renderRiskMatrix(events) {
		var grid = el("div", { class: "paa-matrix" });
		var shortSev = ["Negligible", "Limited", "Significant", "Maximum"];
		var shortLik = ["Negligible", "Limited", "Significant", "Maximum"];

		grid.appendChild(el("div", { class: "paa-matrix-corner" }, [
			el("span", { class: "paa-matrix-axis-y" }, ["Severity"])
		]));
		shortLik.forEach(function (l) {
			grid.appendChild(el("div", { class: "paa-matrix-collabel" }, [l]));
		});

		for (var s = 3; s >= 0; s--) {
			grid.appendChild(el("div", { class: "paa-matrix-rowlabel" }, [shortSev[s]]));
			for (var l = 0; l < 4; l++) {
				var lvl = riskLevelFor(s, l);
				var cell = el("div", { class: "paa-matrix-cell sev-" + LEVEL_KEY[lvl], title: lvl + " risk" });
				// Name the level in every cell so the grid never depends on
				// colour alone to say what a cell means.
				cell.appendChild(el("span", { class: "paa-matrix-lvl" }, [lvl]));
				var dots = el("span", { class: "paa-matrix-dots" });
				events.forEach(function (e) {
					if (e.sevIdx === s && e.likIdx === l) {
						dots.appendChild(el("span", { class: "paa-matrix-dot", title: e.name }, [e.short]));
					}
				});
				cell.appendChild(dots);
				grid.appendChild(cell);
			}
		}

		var legend = el("div", { class: "paa-matrix-legend" });
		events.forEach(function (e) {
			legend.appendChild(el("span", { class: "paa-matrix-legend-item" }, [
				el("span", { class: "paa-matrix-dot" }, [e.short]),
				e.name + (e.level ? " - " + e.level : " - not scored")
			]));
		});

		return el("div", { class: "paa-matrix-wrap" }, [
			grid,
			el("p", { class: "paa-matrix-axis-x" }, ["Likelihood"]),
			legend
		]);
	}

	/* The balancing test is shown as two columns rather than a single number:
	 * the weighing is a judgement, and the assessor needs to see both sides
	 * to write the conclusion the record actually rests on. */
	function renderLiaResult(r) {
		var badgeMap = { low: "Low", medium: "Medium", high: "High", veryhigh: "Prohibited" };
		root.appendChild(el("div", { class: "paa-result-head" }, [
			el("span", { class: "paa-badge " + badgeClass(badgeMap[r.verdictKey]) }, [r.verdict])
		]));
		root.appendChild(el("p", { class: "paa-hero-meaning" }, [r.verdictDetail]));

		var tests = el("div", { class: "paa-stats" }, [
			statTile("Purpose test", r.purposeOk ? "Met" : "Not met", r.purposeOk ? "an interest is articulated" : "no purpose recorded"),
			statTile("Necessity test", r.necessary ? "Met" : "Not met", r.necessary ? "no reasonable alternative" : "alternative available, or no objective"),
			statTile("Balancing test", r.againstWeight + " vs " + r.forWeight, "weight against vs in favour")
		]);
		root.appendChild(el("div", { class: "paa-result-item" }, [el("h4", {}, ["The three-part test"]), tests]));

		if (r.blockers.length) {
			root.appendChild(el("div", { class: "paa-result-item" }, [
				el("h4", {}, ["Blocking issues"]),
				renderFactors(r.blockers)
			]));
		}

		var cols = el("div", { class: "paa-balance" });
		var left = el("div", { class: "paa-balance-col" }, [el("h4", {}, ["Weighing against - the individual's interests"])]);
		if (r.againstF.length) {
			r.againstF.forEach(function (f) {
				left.appendChild(el("div", { class: "paa-factor sev-" + ((f.weight || 1) >= 3 ? "high" : ((f.weight || 1) >= 2 ? "medium" : "low")) }, [
					el("p", {}, [el("strong", {}, [f.title + ": "]), f.detail])
				]));
			});
		} else {
			left.appendChild(el("p", { class: "paa-no-factors" }, ["Nothing recorded against."]));
		}
		var right = el("div", { class: "paa-balance-col" }, [el("h4", {}, ["Weighing in favour - the legitimate interest"])]);
		if (r.forF.length) {
			r.forF.forEach(function (f) {
				right.appendChild(el("div", { class: "paa-factor sev-low" }, [
					el("p", {}, [el("strong", {}, [f.title + ": "]), f.detail])
				]));
			});
		} else {
			right.appendChild(el("p", { class: "paa-no-factors" }, ["Nothing recorded in favour."]));
		}
		cols.appendChild(left);
		cols.appendChild(right);
		root.appendChild(cols);

		root.appendChild(el("p", { class: "paa-help" }, ["The weighing above is a transparent tally of the answers you gave, not a legal determination - the balancing test is a judgement and the recorded conclusion is yours. Whatever the outcome, keep this assessment: relying on legitimate interests without a documented balancing test is itself a compliance gap, and individuals must be told which interest you rely on and how to object."]));
	}

	function renderDpiaResult(r) {
		var statusKey = r.dpiaStatus === "Required" ? "high" : (r.dpiaStatus === "Likely required" ? "medium" : "low");
		root.appendChild(el("div", { class: "paa-result-head" }, [
			el("span", { class: "paa-badge " + (r.residualLevel ? badgeClass(r.residualLevel === "Very High" ? "Prohibited" : r.residualLevel) : "paa-badge-na") },
				[r.residual.level ? ("Residual risk: " + r.residual.level) : (r.highest ? ("Highest feared event: " + r.highest) : "Risk not scored")]),
			el("span", { class: "paa-badge paa-badge-" + statusKey }, ["DPIA: " + r.dpiaStatus])
		]));

		if (r.priorConsultation) {
			root.appendChild(el("div", { class: "paa-callout sev-high" }, [
				el("strong", {}, ["Prior consultation indicated: "]),
				"high residual risk that controls do not reduce to an acceptable level must be referred to the supervisory authority under Art. 36 before processing begins."
			]));
		}

		root.appendChild(el("div", { class: "paa-result-item" }, [
			el("h4", {}, ["Risk matrix"]),
			renderRiskMatrix([r.inherent, r.residual].filter(function (e) { return e.level; }).concat(r.events))
		]));

		if (r.inherent.level || r.residual.level) {
			var otbl = el("table", { class: "paa-table" });
			[r.inherent, r.residual].forEach(function (e) {
				otbl.appendChild(el("tr", {}, [
					el("td", {}, [e.name]),
					el("td", {}, [e.level ? SEVERITY_SCALE[e.sevIdx].split(" - ")[0] + " severity" : "Not rated"]),
					el("td", {}, [e.level ? LIKELIHOOD_SCALE[e.likIdx].split(" - ")[0] + " likelihood" : ""]),
					el("td", {}, [e.level || ""])
				]));
			});
			root.appendChild(el("div", { class: "paa-result-item" }, [el("h4", {}, ["Risk to individuals, before and after mitigation"]), otbl]));
		}

		if (r.scored.length) {
			var tbl = el("table", { class: "paa-table" });
			r.scored.forEach(function (e) {
				tbl.appendChild(el("tr", {}, [
					el("td", {}, [e.name]),
					el("td", {}, [SEVERITY_SCALE[e.sevIdx].split(" - ")[0] + " severity"]),
					el("td", {}, [LIKELIHOOD_SCALE[e.likIdx].split(" - ")[0] + " likelihood"]),
					el("td", {}, [e.level])
				]));
			});
			root.appendChild(el("div", { class: "paa-result-item" }, [el("h4", {}, ["Feared events"]), tbl]));
		}

		if (r.triggers.length) {
			var ul = el("ul", { class: "paa-breakdown" });
			r.triggers.forEach(function (t) { ul.appendChild(el("li", {}, [t])); });
			root.appendChild(el("div", { class: "paa-result-item" }, [
				el("h4", {}, ["Criteria met (" + r.triggers.length + " of " + DPIA_TRIGGERS.length + ")"]), ul
			]));
		}

		root.appendChild(el("div", { class: "paa-result-item" }, [
			el("h4", {}, ["Findings & recommended actions"]),
			renderFactors(r.factors)
		]));

		root.appendChild(el("p", { class: "paa-help" }, ["Risk scoring uses the severity and likelihood scales from the CNIL privacy impact assessment method; the trigger criteria follow Art. 35(3) as expanded by the European Data Protection Board's guidance. Inherent and residual ratings use the same scales and matrix, so the distance between I and R is what the measures achieve. This is decision support for a trained assessor, not legal advice. Check your own supervisory authority's published lists and templates."]));
	}

	var TPSA_BADGE_MAP = { Low: "Low", Medium: "Medium", High: "High", Critical: "Prohibited" };

	/* Small 4x4 heat map marking where this assessment landed: inherent risk
	 * (rows, Low..Critical) against control maturity (columns, Poor..Strong).
	 * Same visual language as the DPIA's severity x likelihood matrix - one
	 * cell marked, rather than several event dots, since there is only one
	 * vendor being assessed here. */
	function renderTpsaMatrix(inherent, maturity) {
		var grid = el("div", { class: "paa-matrix" });
		grid.appendChild(el("div", { class: "paa-matrix-corner" }, [
			el("span", { class: "paa-matrix-axis-y" }, ["Inherent risk"])
		]));
		TPSA_MATURITY_TIERS.forEach(function (t) { grid.appendChild(el("div", { class: "paa-matrix-collabel" }, [t])); });

		var inherentTiers = ["Low", "Medium", "High", "Critical"];
		for (var s = 3; s >= 0; s--) {
			grid.appendChild(el("div", { class: "paa-matrix-rowlabel" }, [inherentTiers[s]]));
			for (var l = 0; l < 4; l++) {
				var lvl = TPSA_RESIDUAL_MATRIX[s][l];
				var cell = el("div", { class: "paa-matrix-cell sev-" + LEVEL_KEY[lvl === "Critical" ? "Very High" : lvl], title: lvl + " residual risk" });
				cell.appendChild(el("span", { class: "paa-matrix-lvl" }, [lvl]));
				if (maturity.tierIdx !== null && s === inherent.tierIdx && l === maturity.tierIdx) {
					cell.appendChild(el("span", { class: "paa-matrix-dots" }, [el("span", { class: "paa-matrix-dot", title: "This assessment" }, ["●"])]));
				}
				grid.appendChild(cell);
			}
		}
		return el("div", { class: "paa-matrix-wrap" }, [
			grid,
			el("p", { class: "paa-matrix-axis-x" }, ["Control maturity"])
		]);
	}

	function renderTpsaResult(r) {
		var badgeLabel = TPSA_BADGE_MAP[r.residual] || r.residual;
		root.appendChild(el("div", { class: "paa-result-head" }, [
			el("span", { class: "paa-badge " + badgeClass(badgeLabel) }, ["Residual risk: " + r.residual + (r.residualProvisional ? " (provisional)" : "")]),
			el("span", {}, ["Control maturity: " + r.maturity.tier])
		]));

		root.appendChild(el("div", { class: "paa-result-item" }, [
			el("h4", {}, ["How the rating was reached"]),
			el("div", { class: "paa-stats" }, [
				statTile("Inherent risk", r.inherent.tier, r.inherent.drivers.length ? ("driven by " + r.inherent.drivers.join(", ")) : "no elevated data or access factors"),
				statTile("Control maturity", r.maturity.tier, r.maturityScore !== null ? (Math.round(r.maturityScore * 100) + "% average across weighted domains") : "no controls answered yet"),
				statTile("Residual risk", r.residual, r.residualProvisional ? "based on inherent risk only" : "inherent risk tempered by control maturity")
			])
		]));

		root.appendChild(el("div", { class: "paa-result-item" }, [
			el("h4", {}, ["Residual risk matrix"]),
			renderTpsaMatrix(r.inherent, r.maturity)
		]));

		// Domain-by-domain breakdown
		var domainRows = r.domainResults.filter(function (dr) { return dr.result.total > 0; });
		if (domainRows.length) {
			var tbl = el("table", { class: "paa-table" });
			domainRows.forEach(function (dr) {
				var d = dr.domain, res = dr.result;
				var pct = res.score !== null ? (Math.round(res.score * 100) + "%") : "-";
				var tier = tpsaMaturityTier(res.score).tier;
				tbl.appendChild(el("tr", {}, [
					el("td", {}, [d.title]),
					el("td", {}, [res.answered + " of " + res.total + " answered"]),
					el("td", {}, [pct]),
					el("td", {}, [res.score === null ? "Not yet assessed" : tier])
				]));
			});
			root.appendChild(el("div", { class: "paa-result-item" }, [el("h4", {}, ["Domain-by-domain breakdown"]), tbl]));
		}

		// Full gap list - every control not marked "Fully in place"
		if (r.allGaps.length) {
			var gapList = el("div", {});
			r.allGaps.forEach(function (g) {
				var sev = g.status === "Not in place" ? (g.weight >= 1.25 ? "high" : "medium") : (g.weight >= 1.25 ? "medium" : "low");
				gapList.appendChild(el("div", { class: "paa-factor sev-" + sev }, [
					el("p", {}, [el("strong", {}, [g.domainTitle + " - " + g.status + ": "]), g.label]),
					g.note ? el("p", { class: "paa-help" }, [g.note]) : null
				]));
			});
			root.appendChild(el("div", { class: "paa-result-item" }, [
				el("h4", {}, ["Gaps to close (" + r.allGaps.length + ")"]), gapList
			]));
		} else if (r.answeredControls > 0) {
			root.appendChild(el("div", { class: "paa-result-item" }, [
				el("h4", {}, ["Gaps to close"]),
				el("p", { class: "paa-no-factors" }, ["Every answered control is marked fully in place."])
			]));
		}

		root.appendChild(el("div", { class: "paa-result-item" }, [
			el("h4", {}, ["Analysis & next steps"]),
			renderFactors(r.factors)
		]));

		root.appendChild(el("p", { class: "paa-help" }, ["Domain structure follows a standard vendor/third-party security due-diligence questionnaire (the same domains a SIG-style or ISO/IEC 27001-aligned assessment covers). Scoring and weighting are this tool's own, transparent methodology, not a published standard - treat it as decision support for a trained assessor, not a substitute for your own third-party risk program's sign-off criteria."]));
	}

	function finishModule() {
		var mod = MODULES[state.moduleId];
		var result = mod.compute(state.answers);
		var name = state.answers.name || "(untitled)";
		// Captured by whichever branch below runs, then used both to save to
		// history and to drive the "download my answers" buttons in the nav -
		// so what you can download always matches exactly what got saved.
		var entry;

		root.innerHTML = "";
		root.className = "";
		root.appendChild(renderModuleSwitchHeader(mod));
		root.appendChild(el("h3", {}, [mod.label + " - Results"]));
		root.appendChild(el("p", {}, [el("strong", {}, [name])]));

		if (state.moduleId === "privacy") {
			root.appendChild(el("div", { class: "paa-result-head" }, [
				el("span", { class: "paa-badge " + badgeClass(result.level) }, [result.level + " risk"]),
				el("span", {}, ["DPIA: " + result.dpia])
			]));
			root.appendChild(el("div", { class: "paa-result-item" }, [
				el("h4", {}, ["Risk factors & recommendations"]),
				renderFactors(result.factors)
			]));
			if ((state.answers.legalGrounds || []).indexOf(ART6_BASES[5]) !== -1 &&
				(state.answers.controlsInPlace || []).indexOf("Legitimate interest balancing test completed") === -1) {
				var liaAnswers = state.answers;
				var liaBox = el("div", { class: "paa-callout sev-medium" }, [
					el("strong", {}, ["You are relying on legitimate interests. "]),
					"That basis requires a documented three-part balancing test, and individuals have to be told which interest you rely on and how to object. The test picks up from here, carrying over what you have already answered."
				]);
				var toLia = el("button", { class: "button paa-to-lia" }, ["Run the Legitimate Interest Test"]);
				toLia.addEventListener("click", function () { startModule("lia", seedLiaFromPrivacyAssessment(liaAnswers)); });
				liaBox.appendChild(el("div", { class: "paa-callout-action" }, [toLia]));
				root.appendChild(liaBox);
			}
			if (result.dpia !== "Not required") {
				var handoffAnswers = state.answers;
				var handoff = el("div", { class: "paa-callout sev-" + (result.dpia === "Required" ? "high" : "medium") }, [
					el("strong", {}, ["A DPIA is " + result.dpia.toLowerCase() + ". "]),
					"The full assessment picks up from here: necessity and proportionality, individual rights, transfers, risks to individuals before and after mitigation, and the three feared security events. What you have already answered carries over."
				]);
				var toDpia = el("button", { class: "button paa-to-dpia" }, ["Continue to the full DPIA"]);
				toDpia.addEventListener("click", function () { startModule("dpia", seedDpiaFromPrivacyAssessment(handoffAnswers)); });
				handoff.appendChild(el("div", { class: "paa-callout-action" }, [toDpia]));
				root.appendChild(handoff);
			}
			entry = { moduleId: "privacy", name: name, date: new Date().toISOString(), resultLabel: result.level + " (DPIA " + result.dpia.toLowerCase() + ")", answers: state.answers, result: result };
			saveHistory(entry);
		} else if (state.moduleId === "lia") {
			renderLiaResult(result);
			entry = { moduleId: "lia", name: name, date: new Date().toISOString(),
				resultLabel: result.verdict, answers: state.answers, result: result };
			saveHistory(entry);
		} else if (state.moduleId === "dpia") {
			renderDpiaResult(result);
			entry = { moduleId: "dpia", name: name, date: new Date().toISOString(),
				resultLabel: (result.residualLevel ? result.residualLevel + " risk" : "Not scored") + " - DPIA " + result.dpiaStatus.toLowerCase(),
				answers: state.answers, result: result };
			saveHistory(entry);
		} else if (state.moduleId === "incident") {
			renderIncidentResult(result);
			entry = { moduleId: "incident", name: name, date: new Date().toISOString(),
				resultLabel: result.na ? "No breach - not scored" : ("SE " + fmt(result.se) + " - " + result.band.label),
				answers: state.answers, result: result };
			saveHistory(entry);
		} else if (state.moduleId === "tpsa") {
			renderTpsaResult(result);
			entry = { moduleId: "tpsa", name: name, date: new Date().toISOString(),
				resultLabel: "Residual: " + result.residual + (result.residualProvisional ? " (provisional)" : "") + " - maturity " + result.maturity.tier,
				answers: state.answers, result: result };
			saveHistory(entry);
		} else if (state.moduleId === "aipath") {
			renderAipathResult(result, state.answers);
			entry = { moduleId: "aipath", name: name, date: new Date().toISOString(),
				resultLabel: result.historyLabel, answers: state.answers, result: result };
			saveHistory(entry);
		} else if (ADDED_MODULE_IDS.indexOf(state.moduleId) !== -1) {
			renderAddedResult(result);
			entry = { moduleId: state.moduleId, name: name, date: new Date().toISOString(),
				resultLabel: result.historyLabel, answers: state.answers, result: result };
			saveHistory(entry);
		} else {
			root.appendChild(el("div", { class: "paa-result-head" }, [
				el("span", { class: "paa-badge " + badgeClass(result.regLevel) }, ["Regulatory: " + result.regLevel]),
				el("span", { class: "paa-badge " + badgeClass(result.bizLevel) }, ["Business risk: " + result.bizLevel])
			]));
			root.appendChild(el("p", { class: "paa-help" }, ["The regulatory level screens the prohibited-practice and high-risk gates only. The business level is an internal triage score for prioritization; it is not a legal assessment, a DPIA, a fundamental rights impact assessment or a conformity assessment."]));
			root.appendChild(el("div", { class: "paa-result-item" }, [
				el("h4", {}, ["Risk factors & recommendations"]),
				renderFactors(result.factors)
			]));
			entry = { moduleId: "ai", name: name, date: new Date().toISOString(), resultLabel: result.regLevel + " / " + result.bizLevel, answers: state.answers, result: result };
			saveHistory(entry);
		}

		var nav = el("div", { class: "paa-nav actions" });
		var again = el("button", { class: "button alt" }, ["New " + mod.label.toLowerCase()]);
		again.addEventListener("click", function () { startModule(state.moduleId); });
		nav.appendChild(again);
		Object.keys(MODULES).forEach(function (id) {
			if (id === state.moduleId) return;
			var go = el("button", { class: "button alt" }, ["Try the " + MODULES[id].label]);
			go.addEventListener("click", function () { startModule(id); });
			nav.appendChild(go);
		});
		var home = el("button", { class: "button alt" }, ["Back to overview"]);
		home.addEventListener("click", goLanding);
		nav.appendChild(home);
		var printBtn = el("button", { class: "button alt" }, ["Print / Save as PDF"]);
		printBtn.addEventListener("click", function () { window.print(); });
		nav.appendChild(printBtn);
		root.appendChild(nav);

		// Every question, answer, and comment from this specific assessment -
		// not just the result shown above - available the moment it finishes,
		// without having to go back to the overview and download the whole
		// saved history to get at just this one.
		var downloadRow = el("div", { class: "paa-nav actions paa-download-answers" });
		var filenameBase = "privacy-ai-assessment-" + slugify(mod.label) + "-" + slugify(name);
		var dlJson = el("button", { class: "button alt paa-download-entry-json" }, ["Download my answers (JSON)"]);
		dlJson.addEventListener("click", function () { downloadEntriesJSON([entry], filenameBase); });
		downloadRow.appendChild(dlJson);
		var dlCsv = el("button", { class: "button alt paa-download-entry-csv" }, ["Download my answers (CSV)"]);
		dlCsv.addEventListener("click", function () { downloadEntriesCSV([entry], filenameBase); });
		downloadRow.appendChild(dlCsv);
		root.appendChild(downloadRow);
		root.appendChild(el("p", { class: "paa-help" }, ["Includes every question and answer you entered for this assessment, plus the note you can restore later from the overview page (\"Restore from file\") if you switch browsers or devices."]));
	}

	// Deep-link support: a link like privacy-ai-assessment.html#tool-dpia jumps
	// straight into that module's first question instead of the landing page,
	// so a homepage button can send someone directly to the tool they want.
	function startFromHash() {
		var m = /^#tool-([a-z]+)$/.exec(window.location.hash || "");
		if (m && MODULES[m[1]]) {
			startModule(m[1]);
			return true;
		}
		return false;
	}

	if (!startFromHash()) {
		renderLanding();
	}

	/* startFromHash only ran once, at load. Clicking a nav link for a tool while
	   already on this page changes the hash without reloading, so nothing
	   happened: the link looked broken from every page except the one you
	   arrived from. Re-read the hash whenever it changes. */
	window.addEventListener("hashchange", function () {
		if (startFromHash()) scrollToTool();
	});
})();
