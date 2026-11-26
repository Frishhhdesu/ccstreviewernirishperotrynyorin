// CCST IT Support Practice Reviewer — Complete 50-Question Bank
// Structured for Certiport-style interactive testing & flashcard review.

window.QUESTIONS_BANK = [
  {
    id: 1,
    domain: "Audio and mobile connectivity",
    title: "WebEx audio output",
    type: "multi",
    chooseCount: 3,
    prompt: "You connect with a client over WebEx. You can hear the client speaking but they cannot hear you. Which three things should the client check to get the audio working properly? (Choose 3)",
    choices: [
      "The correct sound device is selected in WebEx.",
      "The sound isn't being muted.",
      "The operating system volume is turned up.",
      "The input volume is turned up.",
      "The microphone icon is not selected.",
      "The line in property is not disabled."
    ],
    answer: [0, 1, 2],
    why: "The client can be heard, so the client’s microphone is working. The client needs to check their speaker/output device, mute setting, and operating system output volume to hear you."
  },
  {
    id: 2,
    domain: "Audio and mobile connectivity",
    title: "Mobile phone Wi-Fi connection",
    type: "tf_matrix",
    prompt: "A user reports that they have not been able to connect their phone to the WLAN since updating it.\nFor each condition, select True if the condition could relate to the issue or False if the condition has no relationship to the issue.",
    columnHeader: "Condition",
    answerHeader: "Could relate to issue?",
    rows: [
      { statement: "The phone is in Airplane Mode.", answer: true },
      { statement: "The phone is on a different carrier network.", answer: false },
      { statement: "The phone's personal hotspot option is turned off.", answer: false }
    ],
    why: "Airplane Mode can disable Wi-Fi unless Wi-Fi is re-enabled. Cellular carrier choice and an inactive personal hotspot do not prevent ordinary Wi-Fi joining."
  },
  {
    id: 3,
    domain: "Processes and performance",
    title: "Ending an unresponsive process",
    type: "visual_task_manager",
    prompt: "You need to help a Windows user close some Microsoft Edge pages that are no longer responding. You guide them to Task Manager to perform the action.\nWhich Task Manager tab allows the user to close an unresponsive task?",
    tabs: ["Processes", "Performance", "App history", "Startup", "Users", "Details", "Services"],
    answer: "Processes",
    why: "The Processes tab lists active applications. Select Microsoft Edge there, then End task."
  },
  {
    id: 4,
    domain: "Processes and performance",
    title: "Adding virtual machine resources",
    type: "single",
    prompt: "A new employee at your company has just finished being onboarded. She contacts you and complains that her virtual machine is very slow. You suspect that her machine needs more resources allocated to it.\nHow can the virtual machine be configured with more resources?",
    choices: [
      "Resources can be added from the hypervisor software.",
      "Resources can be added from within the virtual machine.",
      "Resources are not configurable after a virtual machine is provisioned.",
      "Resources can be added from either the hypervisor software or from within a virtual machine."
    ],
    answer: 0,
    why: "The hypervisor controls the VM's assigned virtual hardware. Changing a setting inside the guest does not allocate host resources."
  },
  {
    id: 5,
    domain: "Processes and performance",
    title: "Checking whether more memory is needed",
    type: "sequence",
    stepsCount: 2,
    prompt: "A customer complains that the performance of their PC is severely impacted when several applications are open at the same time. You suspect that a memory upgrade might fix the problem.\nYou need to determine whether a memory upgrade is necessary. Which two actions should you ask the user to complete in sequence?",
    choices: [
      "Open Device Manager to check for memory errors.",
      "Open the applications that they frequently use at the same time.",
      "Open Task Manager and report the percent utilization of the processor and system memory.",
      "Open System Information and report how many motherboard memory slots are in use."
    ],
    answer: [1, 2],
    why: "Measuring while the slowdown occurs reveals whether RAM is actually saturated."
  },
  {
    id: 6,
    domain: "Support workflow and cloud files",
    title: "Force quitting a macOS process",
    type: "single",
    prompt: "A MacOS user needs help closing some Safari processes that are no longer responding.\nWhich option will close the processes in Activity Monitor?",
    choices: [
      "Force Quit",
      "Force Stop",
      "End Task",
      "End Process"
    ],
    answer: 0,
    why: "Select the affected process in Activity Monitor, use the stop control, and choose Force Quit."
  },
  {
    id: 7,
    domain: "Support workflow and cloud files",
    title: "Checking a network printer",
    type: "single",
    prompt: "You receive a phone call from a customer who reports they are unable to print. They have already tried printing a test page with no success. They indicate that the printer icon in the taskbar says the job is pending.\nYou suspect that the networked printer is unavailable. What should you do next?",
    choices: [
      "Ask the user which applications they are trying to print from.",
      "Test the printer's network connectivity.",
      "Replace the printer with one that works.",
      "Tell the user to print to a different printer."
    ],
    answer: 1,
    why: "Verify the suspected fault before replacing the printer or sending the user elsewhere."
  },
  {
    id: 8,
    domain: "Support workflow and cloud files",
    title: "Matching help desk terms",
    type: "matching",
    prompt: "Match each help desk term to its scenario.\nYou can use each option once, more than once, or not at all.",
    leftHeader: "Scenario",
    rightHeader: "Correct help desk term",
    options: [
      "Time Management",
      "Ticketing System",
      "Queue Management",
      "Key Performance Indicator"
    ],
    rows: [
      { prompt: "Handle end user requests by priority", answer: "Queue Management" },
      { prompt: "Track documentation about each occurrence", answer: "Ticketing System" },
      { prompt: "Move onto a different job while waiting for the resources needed to complete the previous job", answer: "Time Management" },
      { prompt: "Check the status of a job in response to a customer query", answer: "Ticketing System" }
    ],
    why: "KPI is unused: it is a measure of performance, such as resolution time."
  },
  {
    id: 9,
    domain: "Support workflow and cloud files",
    title: "Working with Office files in Google Drive",
    type: "single",
    prompt: "An employee is struggling with using Google Drive for storing Microsoft Office files that they create and edit on their PC using custom templates. Company policy encourages all employees to store their files on Google Drive, which is available as part of the company's Google Workspace subscription.\nWhat should you recommend to help the employee more easily manage files on Google Drive?",
    choices: [
      "Use AirDrop to transfer and download the files from Google Drive.",
      "Recommend that the user stop using Microsoft Office and only use Google Workspace apps.",
      "Have the employee upload all edited and new files to Google Drive at the end of each work day and then download the required files for editing as needed.",
      "Instruct the employee to download and install Google Drive for Desktop."
    ],
    answer: 3,
    why: "The employee can keep working in Office while Drive syncs the files."
  },
  {
    id: 10,
    domain: "Security, AI, and displays",
    title: "Transparency in AI decisions",
    type: "single",
    prompt: "There are several ethical considerations involved when choosing to use artificial intelligence (AI).\nWhat does the term transparency refer to in relation to those ethical considerations?",
    choices: [
      "Implementing controls to ensure that AI solutions work as intended to help prevent inappropriate use.",
      "Informing a customer when AI is being used to make a decision that could affect them.",
      "Using privacy controls to ensure that personal data usage is allowed.",
      "Ensuring AI is applied across a wide spectrum of diversity."
    ],
    answer: 1,
    why: "This makes the use of AI visible to people affected by it."
  },
  {
    id: 11,
    domain: "Security, AI, and displays",
    title: "Identifying a Wi-Fi impersonation attempt",
    type: "single",
    prompt: "You receive a call from someone claiming to work in your company's networking department. This person attempts to persuade you to use the Wi-Fi details they provide. You suspect an attempted impersonation attack.\nWhich type of impersonation attack is the person attempting?",
    choices: [
      "An Account Takeover",
      "A Cousin Domain attack",
      "A Smishing attack",
      "A Man-in-the-Middle attack."
    ],
    answer: 3,
    why: "An attacker-controlled connection could place the attacker between you and the network."
  },
  {
    id: 12,
    domain: "Security, AI, and displays",
    title: "Using two displays separately",
    type: "visual_display_settings",
    prompt: "A user reports that they just added a second monitor to their computer, but they are seeing the same image on both screens. Each monitor is plugged directly into a separate HDMI port on the computer.\nThe user wants to be able to view different documents on each monitor. Which display mode should they configure?",
    options: [
      "Duplicate these displays",
      "Extend these displays",
      "Show only on 1",
      "Show only on 2"
    ],
    answer: "Extend these displays",
    why: "Duplicate mirrors the same image; Extend provides separate workspace across monitors."
  },
  {
    id: 13,
    domain: "Troubleshooting and accounts",
    title: "Troubleshooting an IP configuration",
    type: "matching",
    prompt: "A user at your company is unable to connect to any other computers on the network or the internet. You suspect the cause might be an IP configuration issue.\nYou need to apply a problem-solving methodology to describe how you would go about solving the problem. To answer, match each problem-solving step to its correct task.",
    leftHeader: "Problem-solving step",
    rightHeader: "Correct task",
    options: [
      "Run ipconfig or ifconfig.",
      "Modify the IP settings on the user's computer.",
      "Ping a remote device from the user's computer.",
      "Log the new network settings into the ticketing system."
    ],
    rows: [
      { prompt: "Gather detailed information.", answer: "Run ipconfig or ifconfig." },
      { prompt: "Implement the plan.", answer: "Modify the IP settings on the user's computer." },
      { prompt: "Observe the results of the implementation.", answer: "Ping a remote device from the user's computer." },
      { prompt: "Document the changes made to solve the problem.", answer: "Log the new network settings into the ticketing system." }
    ],
    why: "Inspect the existing configuration, apply the fix, verify connectivity, and record what changed."
  },
  {
    id: 14,
    domain: "Troubleshooting and accounts",
    title: "Resolving an Active Directory login issue",
    type: "tf_matrix",
    prompt: "A Windows user reports the following:\n‘I have tried logging into my Windows computer with my password several times, but I can't log on.’\nThe computer is a member of an Active Directory domain. You open Active Directory Users and Computers.\nFor each statement, select True if it is a method the technician can use to resolve the login issue or False if the method will not resolve the problem.",
    columnHeader: "Statement",
    answerHeader: "Resolves issue?",
    rows: [
      { statement: "In the user account properties, select Password never expires.", answer: false },
      { statement: "Unlock the user account and have them try their password again.", answer: true },
      { statement: "Reset the user's password.", answer: true },
      { statement: "Select User must change password at next logon.", answer: false }
    ],
    why: "Unlocking can resolve a lockout, and resetting can resolve an unknown or incorrect password. The other account properties alone do not fix the immediate sign-in issue."
  },
  {
    id: 15,
    domain: "Help desk and device troubleshooting",
    title: "Identifying personal information",
    type: "multi",
    chooseCount: 3,
    prompt: "Which three individual pieces of information are personally identifiable information (PII) and should be protected to safeguard an individual’s privacy? (Choose 3.)",
    choices: [
      "Credit card number",
      "First name",
      "Social Security Number (SSN)",
      "Language preference",
      "Place of birth",
      "Email address"
    ],
    answer: [0, 2, 5],
    why: "These individual items can identify or expose an individual. A first name, language preference, or birthplace alone does not serve the same role in this question."
  },
  {
    id: 16,
    domain: "Help desk and device troubleshooting",
    title: "Predictive and generative AI",
    type: "tf_matrix",
    prompt: "You consider using AI to find solutions to common Help Desk issues at your company.\nFor each statement about AI, select True or False.",
    columnHeader: "Statement",
    answerHeader: "Answer",
    rows: [
      { statement: "Predictive AI uses historical data to forecast future outcomes.", answer: true },
      { statement: "Generative AI creates new content based on trained, unstructured data.", answer: true },
      { statement: "Generative AI is more reliable than predictive AI.", answer: false }
    ],
    why: "Predictive AI forecasts from past data. Generative AI creates content. Reliability cannot be ranked categorically by AI type."
  },
  {
    id: 17,
    domain: "Help desk and device troubleshooting",
    title: "Steps in problem solving",
    type: "multi",
    chooseCount: 3,
    prompt: "Which three steps are part of the problem-solving process? (Choose 3.)",
    choices: [
      "Create an abstract problem statement.",
      "Narrow the number of potential causes to create an efficient action plan.",
      "Gather the facts to isolate possible causes.",
      "Define the problem.",
      "Expand the number of potential causes to create an efficient action plan.",
      "Avoid isolating possible causes."
    ],
    answer: [1, 2, 3],
    why: "Start with a defined problem, collect evidence, and narrow the causes before acting."
  },
  {
    id: 18,
    domain: "Help desk and device troubleshooting",
    title: "Checking USB ports in Device Manager",
    type: "sequence",
    stepsCount: 3,
    prompt: "A user reports that they are having issues connecting devices to any USB port on their Windows laptop. You need to tell the user how to check the USB ports for errors.\nWhich three actions should the user complete in sequence?",
    choices: [
      "Click the arrow next to Universal Serial Bus Controllers.",
      "Verify the UPnP Device Host is Status is Running.",
      "Type Services in the search field next to the Windows icon and press Enter on the keyboard.",
      "Check the USB devices for warning indicators.",
      "Type Device Manager in the search field next to the Windows icon and press Enter on the keyboard.",
      "Click the arrow next to Ports (COM & LPT)."
    ],
    answer: [4, 0, 3],
    why: "Device Manager lists the USB controllers and their error indicators."
  },
  {
    id: 19,
    domain: "Help desk and device troubleshooting",
    title: "Purpose of queue management",
    type: "single",
    prompt: "What is the purpose of a queue management system for a help desk?",
    choices: [
      "It allows clients to choose their place in the queue.",
      "It allows technicians to choose which ticket they want to complete.",
      "It ensures that customer issues are addressed based only on issue complexity.",
      "It ensures that customer issues are addressed fairly and timely."
    ],
    answer: 3,
    why: "The queue tracks and prioritizes requests for orderly service."
  },
  {
    id: 20,
    domain: "Help desk and device troubleshooting",
    title: "Device Manager warning symbols",
    type: "visual_device_manager_icons",
    prompt: "A help desk technician is using Windows Device Manager to troubleshoot a hardware issue reported by a user. Which indicator identifies a device that might be malfunctioning?\nChoose the indicator that warns of a device or driver problem.",
    choices: [
      { id: "A", label: "Yellow warning triangle (!)", iconType: "warning" },
      { id: "B", label: "Normal device icon (no overlay)", iconType: "normal" },
      { id: "C", label: "Red X / critical error overlay", iconType: "error" },
      { id: "D", label: "Downward arrow (disabled device)", iconType: "disabled" }
    ],
    answer: "A",
    why: "A yellow warning triangle in Device Manager signals a possible device or driver problem."
  },
  {
    id: 21,
    domain: "Help desk and device troubleshooting",
    title: "Clearing a stalled print queue",
    type: "single",
    prompt: "The following support ticket was submitted by an employee:\n“I just received an important email. When I tried to print it, it did not print. It’s the same printer I always use when I need to print important emails.”\nYou investigate and discover that the local workgroup printer was unplugged during the evening. You plug it in and the printer restarts successfully. You establish a Remote Desktop session with the computer having the problem and attempt to print the file again. The file still does not print. What should you do next?",
    choices: [
      "Check that the employee’s PC is connected to the network.",
      "Clear the print queue and try to print again.",
      "Reinstall the printer drivers on the employee’s computer.",
      "Verify that the printer is set as the default printer on the employee’s computer."
    ],
    answer: 1,
    why: "Jobs queued while the printer was unplugged may be blocking new jobs."
  },
  {
    id: 22,
    domain: "Help desk and device troubleshooting",
    title: "Writing a useful help desk ticket",
    type: "multi",
    chooseCount: 3,
    prompt: "Which three practices help create clear, concise, and factual documentation for an IT help desk ticket? (Choose 3.)",
    choices: [
      "Write a detailed description of the problem in the ticket body.",
      "Add resolution details.",
      "Write a summarized description of the problem in the ticket body.",
      "Collect personal data for later identity verification.",
      "Assign a category."
    ],
    answer: [0, 1, 4],
    why: "The ticket body should record the relevant facts of the problem, while the category makes it searchable and the resolution records what fixed it."
  },
  {
    id: 23,
    domain: "Help desk and device troubleshooting",
    title: "Documenting repeated browser issues",
    type: "ticket_cards",
    prompt: "You have two interactions with a user regarding their inability to reach https://thephotoclub.net using Microsoft Edge. Which ticket summary is prepared properly?\nCompare the ticket summaries below.",
    choices: [
      {
        body: "The user reported that they are unable to reach thephotoclub.net. I was able to reproduce the problem in Edge.\n\nSecond Interaction Update:\nThe user called in to the helpdesk again and reported not being able to reach thephotoclub.net still. When asked, after troubleshooting, it was determined that the user was using Edge again. The user walked me through their Edge settings, and it was determined that a company profile had been loaded. Since the website loads on Chrome, I recommended they use Chrome and closed the ticket."
      },
      {
        body: "The user reported that they are unable to reach thephotoclub.net. When troubleshooting with the user, I was able to reproduce the problem in Edge. However, the website loaded in Chrome. I instructed the user to use Chrome until I can determine what the issue is.\n\nSecond Interaction Update:\nThe user called in to the helpdesk again with the same issue. The user was still using Edge. After some troubleshooting, I determined that the user had a proxy server configured in Internet Options. This is not the standard configuration.\n\nTicket was escalated to Tier 2."
      },
      {
        body: "The customer reported that they are unable to reach thephotoclub.net. When troubleshooting with the customer, I was able to reproduce the problem in Edge. However, the website loaded perfectly in Chrome. I instructed the user to use Chrome until I can determine what the issue is.\n\nSecond Interaction Update:\nCustomer called again and after reminding the customer about our previous conversation, the customer agreed to use Chrome."
      },
      {
        body: "thephotoclub.net, Edge - unable to reach. Told customer to use Chrome.\nChrome worked!\nTicket escalated to Tier 1.\n\nSecond Interaction Update:\nUser still using Edge, told them to use Chrome."
      }
    ],
    answer: 1,
    why: "It describes reproducible findings, the second interaction, the suspected cause, and the actual escalation. Do not close a ticket simply because a different browser works."
  },
  {
    id: 24,
    domain: "Help desk and device troubleshooting",
    title: "Comparing password strength",
    type: "single",
    prompt: "Which password is most secure?\nCompare the passwords below, including their length and character patterns.",
    choices: [
      "A.  zxcvbnm,.?",
      "B.  IL0veP@nc@Ke$",
      "C.  Jonathan1!",
      "D.  oNOm@topoeia"
    ],
    answer: 1,
    why: "Among the displayed options it combines greater length with varied characters; the short keyboard pattern and a name with a number are predictable."
  },
  {
    id: 25,
    domain: "Help desk and device troubleshooting",
    title: "Matching Windows diagnostic tools",
    type: "matching",
    prompt: "Match each Windows tool to its description.",
    leftHeader: "Description",
    rightHeader: "Windows tool",
    options: [
      "Task Manager",
      "System Information",
      "Ipconfig",
      "Event Viewer"
    ],
    rows: [
      { prompt: "Allows a user to view the performance of the system.", answer: "Task Manager" },
      { prompt: "Displays a comprehensive view of the hardware, components, and software environment.", answer: "System Information" },
      { prompt: "Used to view network settings.", answer: "Ipconfig" },
      { prompt: "Shows logs of application and system messages, including errors, information messages, and warnings.", answer: "Event Viewer" }
    ],
    why: "These show live performance, system hardware/software details, IP configuration, and Windows event logs respectively."
  },
  {
    id: 26,
    domain: "Help desk and device troubleshooting",
    title: "Responding to application crashes",
    type: "single",
    prompt: "A user calls the help desk and states that their computer crashes every time they use a specific application. What should be your initial response to the user?",
    choices: [
      "Ask the user to provide detailed information about actions leading up to the crash and error messages displayed.",
      "Provide the user with alternative applications to use until the issue resolves itself.",
      "Ask the user to stop using the application until a software update is released by the company.",
      "Ask the user to restart their computer."
    ],
    answer: 0,
    why: "Gather information before selecting a remedy."
  },
  {
    id: 27,
    domain: "Help desk and device troubleshooting",
    title: "Approving an application installation",
    type: "single",
    prompt: "A user is trying to install a productivity application by downloading it from the vendor’s website. A user account control message prompts them for administrative login. They do not have administrator credentials. What should you do?",
    choices: [
      "Tell the user to continue with the installation using their user account password.",
      "Tell the user to submit an IT ticket to get approval for the application.",
      "Give the user an administrator password to enter in the prompt.",
      "Tell the user to download the application from a 3rd-party Appstore."
    ],
    answer: 1,
    why: "Administrative approval and installation should follow company procedures."
  },
  {
    id: 28,
    domain: "Help desk and device troubleshooting",
    title: "Choosing an internet-capable IPv6 address",
    type: "single",
    prompt: "Which IPv6 address would be assigned by DHCPv6 to a host that needs to reach IPv6-only resources on the internet?",
    choices: [
      "ff05::ff",
      "fe80::b1e8:6ee4:1f37:af98",
      "2001:1db8:1234::1",
      "fd4c:3456:0012a::1"
    ],
    answer: 2,
    why: "It is the global unicast choice; the others begin with multicast, link-local, and unique-local prefixes respectively."
  },
  {
    id: 29,
    domain: "Help desk and device troubleshooting",
    title: "Troubleshooting mobile Wi-Fi",
    type: "single",
    prompt: "A help desk technician is troubleshooting Wi-Fi connectivity issues on a user’s mobile phone. Restarting the phone and router did not resolve the issue. Which next step should a help desk technician take to attempt to resolve the issue?",
    choices: [
      "Reset the network settings to default.",
      "Ensure that airplane mode is off.",
      "Update the OS to the latest version.",
      "Replace the SIM card."
    ],
    answer: 1,
    why: "Check a simple radio setting before changing network configuration."
  },
  {
    id: 30,
    domain: "Help desk and device troubleshooting",
    title: "Remote control without the user present",
    type: "single",
    prompt: "You need to provide remote technical support to a colleague who is encountering computer issues while working from home on their Windows 11 computer. The colleague needs you to troubleshoot and resolve the problem while they are at lunch. Which remote access software option allows direct control of the end user’s device without requiring the user to be present?",
    choices: [
      "Remote Desktop",
      "Remote Assistance",
      "Virtual Network Computing (VNC)",
      "Cisco WebEx"
    ],
    answer: 0,
    why: "An authorized Remote Desktop login can operate an unattended Windows PC; remote assistance typically depends on the user joining."
  },
  {
    id: 31,
    domain: "Help desk and device troubleshooting",
    title: "Grounding before an SSD upgrade",
    type: "dropdown_sentence",
    prompt: "You are adding a new solid state drive (SSD) to a customer’s desktop computer. You need to follow safety procedures to prevent electrical shock and electrostatic discharge. Complete the grounding and power procedure by choosing the correct options.",
    parts: [
      {
        prefix: "Ensure that the computer remains ",
        options: [
          "plugged into a grounded outlet and turned off at the power supply.",
          "plugged into an ungrounded outlet and turned on.",
          "unplugged from the outlet and turned on."
        ],
        answer: "plugged into a grounded outlet and turned off at the power supply.",
        suffix: ""
      },
      {
        prefix: "Discharge static electricity by ",
        options: [
          "touching the metal chassis.",
          "touching the plastic bezel.",
          "touching the motherboard."
        ],
        answer: "touching the metal chassis.",
        suffix: ""
      },
      {
        prefix: "Be sure to ground yourself ",
        options: [
          "before",
          "after",
          "while"
        ],
        answer: "before",
        suffix: " touching and installing the new SSD."
      }
    ],
    why: "Of the listed power options, the grounded outlet with the power supply switched off is the intended choice. Ground yourself before touching the SSD. For actual hardware service, follow the manufacturer’s directions for disconnecting power."
  },
  {
    id: 32,
    domain: "Help desk and device troubleshooting",
    title: "Opening Task Manager",
    type: "multi",
    chooseCount: 3,
    prompt: "A user reports that a Windows application is frozen. Which three methods can you use to start the Task Manager app so it can be used to close the application? (Choose 3.)",
    choices: [
      "Press Ctrl Shift Esc on the keyboard.",
      "Right click the Start icon and choose Task Manager.",
      "Right click on the taskbar and choose Task Manager.",
      "Right click on the desktop and choose Task Manager.",
      "Press Ctrl Alt Esc on the keyboard."
    ],
    answer: [0, 1, 2],
    why: "All three selected methods open Task Manager. The other two do not."
  },
  {
    id: 33,
    domain: "Help desk and device troubleshooting",
    title: "Identifying sensitive personal information",
    type: "single",
    prompt: "Company policy states that all sensitive PII will be removed from company servers after 3 months of inactivity. A user requests verification that their data was removed after this date. You check the server and there is still user data present, but the removal was successful. Which data should have been removed?",
    choices: [
      "Full Name",
      "Phone Number",
      "Physical Address",
      "Email Address",
      "Driver’s License Number"
    ],
    answer: 4,
    why: "The policy specifically targets sensitive PII; a government ID number is the sensitive choice in this list."
  },
  {
    id: 34,
    domain: "Identity, connectors, and networks",
    title: "Verifying identity before resetting a password",
    type: "single",
    prompt: "You are a help desk technician at Healthy Eats. The company has 1000 employees in multiple locations. An end user calls you via telephone and states the following:\n“I am Jane Doe with the Accounting Department. I have forgotten my password, and I have a huge deadline approaching. I need you to reset my password as soon as possible so that payroll checks can be issued.”\nWhat should you do?",
    choices: [
      "Call Jane Doe’s manager using their company number to verify Jane Doe’s needs and identity.",
      "Reset the password because Jane Doe has to process payroll immediately.",
      "Request Jane Doe’s call back number so that you can reset the password and call Jane Doe back to verify the reset was successful.",
      "Ask Jane Doe for their email address so that you can email them to verify identity."
    ],
    answer: 0,
    why: "Confirm the request through a trusted company contact before changing access. An urgent claim and contact details supplied by the caller do not establish identity."
  },
  {
    id: 35,
    domain: "Identity, connectors, and networks",
    title: "Matching cable connector shapes",
    type: "visual_connectors",
    prompt: "Match each labeled connector (A–F) to its name. The available names are DVI, HDMI, Mini DisplayPort, Power Cable, RJ-45, and USB-A.",
    options: ["Mini DisplayPort", "USB-A", "RJ-45", "DVI", "HDMI", "Power Cable"],
    rows: [
      { label: "Connector A", answer: "Mini DisplayPort" },
      { label: "Connector B", answer: "USB-A" },
      { label: "Connector C", answer: "RJ-45" },
      { label: "Connector D", answer: "DVI" },
      { label: "Connector E", answer: "HDMI" },
      { label: "Connector F", answer: "Power Cable" }
    ],
    why: "The RJ-45 plug has the familiar network-cable clip and contacts; DVI is the broad multi-pin video connector; USB-A is rectangular. Identify each remaining video or power connector by its shape and mating port."
  },
  {
    id: 36,
    domain: "Identity, connectors, and networks",
    title: "Identifying computer interface ports",
    type: "visual_ports",
    prompt: "Match the four ports from left to right with the available interface types: DisplayPort, LAN, HDMI, USB-C, and DVI-I. One type will not be used.",
    options: ["HDMI", "DisplayPort", "USB-C", "LAN", "DVI-I"],
    rows: [
      { label: "Port 1 (Leftmost)", answer: "HDMI" },
      { label: "Port 2", answer: "DisplayPort" },
      { label: "Port 3", answer: "USB-C" },
      { label: "Port 4 (Rightmost)", answer: "LAN" }
    ],
    why: "HDMI has a tapered opening; full-size DisplayPort has one angled corner; USB-C is a small oval; the LAN port is the wider RJ-45 Ethernet jack. DVI-I is unused."
  },
  {
    id: 37,
    domain: "Identity, connectors, and networks",
    title: "Reading a Linux network address and broadcast address",
    type: "visual_linux_ip",
    prompt: "Use this network interface output to answer the questions below.",
    terminal: "eth0: <BROADCAST,MULTICAST,UP,LOWER_UP> mtu 1500 qdisc mq state UP group default qlen 1000\n    link/ether 00:12:4d:83:2c:08 brd ff:ff:ff:ff:ff:ff\n    inet 172.10.47.147/24 brd 172.10.47.255 scope global dynamic noprefixroute eth0\n       valid_lft 85000sec preferred_lft 85000sec\n    inet6 fe08:cc1c:72fa:dd9f:47ec/64 scope link noprefixroute",
    subQuestions: [
      {
        question: "What happens if you send a message to 172.10.47.255?",
        options: [
          "It is sent to all hosts on the local 172.10.47.0/24 subnet.",
          "It is sent only to the loopback interface.",
          "It is sent to the default gateway only.",
          "It is dropped because .255 is an invalid address."
        ],
        answer: "It is sent to all hosts on the local 172.10.47.0/24 subnet."
      },
      {
        question: "Is 172.10.47.254 on the same network?",
        options: ["Yes", "No"],
        answer: "Yes"
      },
      {
        question: "What is the IP address of the physical network adapter?",
        options: ["172.10.47.147", "172.10.47.255", "127.0.0.1", "172.10.47.0"],
        answer: "172.10.47.147"
      }
    ],
    why: "The eth0 interface has 172.10.47.147/24. A /24 mask defines the 172.10.47.0–172.10.47.255 range: .254 is a usable host address and .255 is the subnet broadcast address. The 127.0.0.1 entry belongs to the loopback interface."
  },
  {
    id: 38,
    domain: "Security, operating systems, and hardware",
    title: "Enrolling in multifactor authentication",
    type: "multi",
    chooseCount: 2,
    prompt: "A user who has been on vacation for the past 30 days calls the help desk and reaches you. The user reports the following: “Before I left for vacation, I changed my password and made sure it worked. My password is not due to be reset for another 60 days, but I can’t log in to the network.” While the user was gone, the company established a requirement for Multi-Factor Authentication (MFA). Which two actions could you take to resolve the problem? (Choose 2.) Each correct answer presents a complete solution.",
    choices: [
      "Tell the user to change their password to one that meets complexity requirements.",
      "Set the user’s password to never expire.",
      "Tell the user to add a phone number to their account for SMS verification.",
      "Unlock the user’s account.",
      "Tell the user to install the company’s authenticator app."
    ],
    answer: [2, 4],
    why: "Either enrollment method supplies the newly required second factor. The password worked before the MFA policy change and is not due to expire."
  },
  {
    id: 39,
    domain: "Security, operating systems, and hardware",
    title: "Remote Desktop connection support by Windows edition",
    type: "multi",
    chooseCount: 2,
    prompt: "Which two operating systems support Remote Desktop client connections? (Choose 2.)",
    choices: [
      "Windows 11 Pro",
      "Windows 10 Enterprise",
      "Windows 11 Home",
      "Windows 10 Home"
    ],
    answer: [0, 1],
    why: "Pro and Enterprise can host incoming Remote Desktop sessions. The wording is ambiguous: all four listed Windows editions can initiate a Remote Desktop connection as a client, including Home. Home cannot host an incoming Remote Desktop session."
  },
  {
    id: 40,
    domain: "Security, operating systems, and hardware",
    title: "Protecting customer payment details",
    type: "single",
    prompt: "A customer support representative receives an email from a client that contains their full name, address, and credit card details and a request to update their billing information. Which action should the representative take?",
    choices: [
      "Store the data in encrypted storage.",
      "Save the data on a personal device.",
      "Print the message and personally deliver it to the accounting department.",
      "Openly share the information with the accounting department."
    ],
    answer: 0,
    why: "Of the available actions, encrypted, approved storage protects sensitive payment information. Follow the organization’s payment handling procedure and retain only data that is necessary."
  },
  {
    id: 41,
    domain: "Security, operating systems, and hardware",
    title: "Reading Windows network settings with ipconfig",
    type: "multi",
    chooseCount: 2,
    prompt: "A network technician suspects that a client’s Windows computer is not correctly connecting to the office network. To diagnose the issue, the technician runs the ipconfig command on the client’s computer. Which two pieces of information can the technician expect to obtain by running this command? (Choose 2.)",
    choices: [
      "The firewall settings currently applied.",
      "The IP address assigned to the computer.",
      "The wireless network SSID.",
      "The default gateway address configured on the computer.",
      "The encryption type used by the Wi-Fi network."
    ],
    answer: [1, 3],
    why: "ipconfig lists network adapter addressing, including the assigned IP address and default gateway. It does not display the Wi-Fi SSID, Wi-Fi encryption type, or firewall settings."
  },
  {
    id: 42,
    domain: "Security, operating systems, and hardware",
    title: "Sharing a USB drive between macOS and Windows",
    type: "single",
    prompt: "A customer reports the following problem: “I purchased a 256 GB USB drive to use for transferring files from my personal computer to my work computer. My personal computer runs Sonoma. My work computer runs Windows. I can copy files from my work computer to the USB drive. However, I cannot copy files from my personal computer to the USB drive.” What should the customer do to solve this problem?",
    choices: [
      "Return the USB drive for a replacement.",
      "Format the USB drive with exFAT file system.",
      "Run diagnostics on the USB drive to determine if the file system is corrupt.",
      "Defragment the USB drive."
    ],
    answer: 1,
    why: "exFAT supports writing files from both macOS and Windows. First copy any files that must be kept elsewhere: formatting erases the drive’s contents."
  },
  {
    id: 43,
    domain: "Security, operating systems, and hardware",
    title: "Verifying an urgent survey email",
    type: "single",
    prompt: "You receive an email from a user with the display name of the president of your company. The email requests that you log into the provided link to fill out a survey. The survey must be completed by end of business. What should you do?",
    choices: [
      "Click the link in the email to fill out the survey.",
      "Check the email address in the signature.",
      "Reply to the sender asking them to verify the email’s legitimacy.",
      "Call the IT department to verify that the email is valid."
    ],
    answer: 3,
    why: "A display name can be impersonated. Verify the request through a trusted contact method before using the link."
  },
  {
    id: 44,
    domain: "Security, operating systems, and hardware",
    title: "Choosing a Windows tool for the task",
    type: "matching",
    prompt: "Match each Windows tool to its appropriate usage scenario.",
    leftHeader: "Usage scenario",
    rightHeader: "Windows tool",
    options: [
      "Device Manager",
      "Disk Management",
      "Display Settings",
      "Task Manager"
    ],
    rows: [
      { prompt: "The technician is helping a user set up multiple monitors so they can work more efficiently.", answer: "Display Settings" },
      { prompt: "The technician advises a user on how to prepare a new external hard drive for file backup by formatting it and assigning a drive letter.", answer: "Disk Management" },
      { prompt: "To address complaints of a sluggish computer, the technician guides the user through identifying programs that are consuming too much system resources.", answer: "Task Manager" },
      { prompt: "A user is having trouble with their newly connected webcam not functioning correctly, and the technician needs to verify the driver installation.", answer: "Device Manager" }
    ],
    why: "Display Settings controls monitor layouts; Disk Management formats volumes and assigns letters; Task Manager shows resource use; Device Manager shows devices and drivers."
  },
  {
    id: 45,
    domain: "Security, operating systems, and hardware",
    title: "Granting an app permission on a Mac",
    type: "single",
    prompt: "A user reports the following: “I recently got a prompt on my Mac to give an app permissions. I accidentally clicked Deny. Now I can’t open the app.” You need to tell the user where to go to grant the necessary permissions to the application. Which feature should they use?",
    choices: [
      "Desktop & Dock",
      "Privacy and Security",
      "Users & Groups > Add Group",
      "Passwords > Security Permissions"
    ],
    answer: 1,
    why: "The Mac’s Privacy & Security settings control permissions granted to individual apps."
  },
  {
    id: 46,
    domain: "Security, operating systems, and hardware",
    title: "Risks of a manually assigned IP address on a DHCP network",
    type: "multi",
    chooseCount: 2,
    prompt: "An office uses a DHCP server for all computers on the network. A user calls to report problems connecting to the network. You discover that the computer has been configured with a manual IP address. Which two possible negative effects could this have? (Choose 2.)",
    choices: [
      "The PC may connect to a different DHCP server.",
      "Another user might lose network connectivity.",
      "The PC may experience a failed ping test to its own IP.",
      "The PC may lose complete access to the network."
    ],
    answer: [1, 3],
    why: "An address collision can interrupt another user’s connection. An incorrect manually assigned address or gateway can prevent the affected PC from reaching the network."
  },
  {
    id: 47,
    domain: "Security, operating systems, and hardware",
    title: "Resolving denied access to a shared file",
    type: "visual_permissions",
    prompt: "John Douglas called the help desk because he is unable to view the Test.docx file on his mapped network drive. He can access other files on the drive. The owner of the file indicates that they gave John access.\nWhich setting was misconfigured? Select the misconfigured setting in the permissions dialog.",
    fileName: "E:\\Test.docx",
    owner: "Company Pro (RAINBOWRA\\Company Pro)",
    rows: [
      { principal: "John Douglas (RAINBOWRA\\jdouglas)", type: "Deny", access: "Read & execute", inherited: "None" },
      { principal: "Administrators (RAINBOWRA\\Administrators)", type: "Allow", access: "Full control", inherited: "E:\\" },
      { principal: "SYSTEM", type: "Allow", access: "Full control", inherited: "E:\\" },
      { principal: "Authenticated Users", type: "Allow", access: "Modify", inherited: "E:\\" },
      { principal: "Users (RAINBOWRA\\Users)", type: "Allow", access: "Read & execute", inherited: "E:\\" }
    ],
    answer: 0,
    why: "An explicit Deny for John prevents him from opening the file even though the Users or Authenticated Users groups have Allow permissions. His access to other files indicates that the mapped drive itself is reachable."
  },
  {
    id: 48,
    domain: "Security, operating systems, and hardware",
    title: "Querying DNS records from the command line",
    type: "single",
    prompt: "You are investigating a DNS problem. Which command can you use to query DNS records from a command-line interface?",
    choices: [
      "netstat",
      "traceroute",
      "nslookup",
      "ping"
    ],
    answer: 2,
    why: "nslookup queries DNS servers for records and address resolution."
  },
  {
    id: 49,
    domain: "Security, operating systems, and hardware",
    title: "Identifying motherboard component locations",
    type: "visual_motherboard",
    prompt: "A customer purchased a new motherboard for a desktop computer and needs help identifying where to install the CPU and RAM and where to connect an internal disk drive. Match each indicated location to CPU, RAM, Expansion Card, or Internal Disk Drive. A component may be unused.",
    options: ["CPU", "RAM", "Expansion Card", "Internal Disk Drive"],
    rows: [
      { label: "Location 1 (Square central socket)", answer: "CPU" },
      { label: "Location 2 (Long parallel memory slots)", answer: "RAM" },
      { label: "Location 3 (SATA connectors at board's edge)", answer: "Internal Disk Drive" }
    ],
    why: "A CPU fits in the central socket, RAM modules fit in DIMM slots, and the internal drive connects by cable to a SATA port. The long horizontal PCIe slot is for an expansion card, not the drive itself."
  },
  {
    id: 50,
    domain: "Security, operating systems, and hardware",
    title: "Reporting a suspicious benefits email",
    type: "single",
    prompt: "Jason states that he received an email claiming to be from Human Resources. It is addressed to jason@sunsetweb.com, sent from hrdept@mybenefits.biz, and has the subject “Policy Change.” The message reads: “Dear Employee, Your benefits policy is changing at the end of the month. Please click this link to register for a consultation. Failure to register by the end of the month will result in loss of benefits. Sincerely, Human Resources Department.” What should you tell Jason to do?",
    choices: [
      "Reply to the email and ask for more information. Copy the IT department in your reply.",
      "Show another employee and ask if they think the email is from the Human Resources department.",
      "Click on the link to see if the email is authentic and came from inside their company.",
      "Report the email to the IT department that handles threats at their company, then delete the email."
    ],
    answer: 3,
    why: "The unrelated sender domain, generic greeting, link, and threatened loss of benefits are signs of phishing. Reporting lets the security team investigate."
  }
];
