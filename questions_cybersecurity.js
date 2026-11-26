// CCST Cybersecurity Reviewer — Complete 179-Question Bank
window.CYBERSECURITY_BANK = [
  {
    id: 1,
    domain: "01 Network defense and wireless security",
    title: "Question 001",
    type: "single",
    prompt: "Which of the following services or protocols can be used to ensure the security and compliance of an organization's network?",
    choices: [
      "NTP (Network Time Protocol)",
      "SNMP (Simple Network Management Protocol)",
      "DHCP (Dynamic Host Configuration Protocol)",
      "DNS (Domain Name System)"
    ],
    answer: 1,
    why: "SNMP supports monitoring and managing network devices. SNMPv3 can authenticate and encrypt management exchanges. NTP, DHCP, and DNS also support secure operations; none of these protocols alone ensures security or regulatory compliance. B is the best management-focused choice, but the question is broad."
  },
  {
    id: 2,
    domain: "01 Network defense and wireless security",
    title: "Question 002",
    type: "single",
    prompt: "Which network security feature helps protect against unauthorized data access and ensures confidentiality of sensitive information?",
    choices: ["Firewall", "VPN", "Intrusion Detection System", "Antivirus"],
    answer: 1,
    why: "An encrypted VPN protects the confidentiality of traffic crossing an untrusted network. A firewall also limits unauthorized access, so the wording overlaps access control and confidentiality. VPN is the strongest fit when the intended protection is encrypted communication."
  },
  {
    id: 3,
    domain: "01 Network defense and wireless security",
    title: "Question 003",
    type: "single",
    prompt: "What is the purpose of a firewall in a network security system?",
    choices: [
      "To prevent unauthorized access to or from private networks",
      "To scan and filter network traffic for potential threats",
      "To encrypt data transmitted over the network",
      "To provide secure remote access to the network"
    ],
    answer: 0,
    why: "A firewall prevents unauthorized network access by enforcing traffic rules. B can also describe traffic inspection in a modern firewall, so the alternatives overlap. A states the general purpose most directly; firewalls do not inherently encrypt all traffic or provide remote access."
  },
  {
    id: 4,
    domain: "01 Network defense and wireless security",
    title: "Question 004",
    type: "single",
    prompt: "Which of the following is a characteristic of a network-based firewall?",
    choices: [
      "Inspects and filters traffic at the application layer",
      "Operates at the data link layer",
      "Provides protection against external threats only",
      "Requires software installed on client devices"
    ],
    answer: 0,
    why: "Application-aware network firewalls can inspect and filter application-layer traffic, making A the best listed choice. Basic packet-filtering firewalls need not do this. C is incorrect because network firewalls can also protect internal segments; D describes endpoint deployment rather than a network appliance."
  },
  {
    id: 5,
    domain: "01 Network defense and wireless security",
    title: "Question 005",
    type: "single",
    prompt: "Which of the following features of the Cisco Identity Services Engine (ISE) allows network administrators to define policies for controlling access to network resources based on user identities and user or group attributes?",
    choices: ["Network Access Profiles", "Identity Firewall", "Profiling", "TrustSec"],
    answer: 3,
    why: "TrustSec uses identity-derived security groups and tags to enforce group-based access policies, making D the closest listed technology. The precise ISE mechanism described is authorization policies and authorization profiles, which are not accurately named among the choices. Profiling classifies endpoints and is not itself the authorization mechanism."
  },
  {
    id: 6,
    domain: "01 Network defense and wireless security",
    title: "Question 006",
    type: "single",
    prompt: "Which security feature provides network segmentation by creating virtual networks?",
    choices: ["VLANs", "Intrusion Prevention System (IPS)", "Virtual Private Network (VPN)"],
    answer: 0,
    why: "VLANs create separate Layer 2 broadcast domains on shared switching infrastructure, providing network segmentation. Restricting communication between VLANs also requires routing policy, ACLs, or firewalls."
  },
  {
    id: 7,
    domain: "01 Network defense and wireless security",
    title: "Question 007",
    type: "single",
    prompt: "Which of the following is a network security device that operates at the session layer of the OSI model?",
    choices: ["Firewall", "Intrusion Detection System (IDS)", "Intrusion Prevention System (IPS)", "SSL/TLS"],
    answer: 0,
    why: "A circuit-level gateway is a type of firewall commonly associated with session establishment in introductory OSI discussions. IDS and IPS are not exclusively session-layer devices, and SSL/TLS is not a device. Because the options omit circuit-level gateway, A is conditional rather than a universal description of every firewall."
  },
  {
    id: 8,
    domain: "01 Network defense and wireless security",
    title: "Question 008",
    type: "single",
    prompt: "Which of the following is true regarding secure web gateways (SWG)?",
    choices: [
      "SWGs provide protection against malware and advanced threats",
      "SWGs are primarily used to secure internal web applications.",
      "SWGs are no longer necessary with the advent of cloud-based applications.",
      "SWGs can only be deployed on-premises"
    ],
    answer: 0,
    why: "A secure web gateway applies policy to users' outbound web access and can inspect downloads or block malicious destinations. It differs from a web application firewall protecting an organization's hosted application and may be cloud delivered."
  },
  {
    id: 9,
    domain: "01 Network defense and wireless security",
    title: "Question 009",
    type: "single",
    prompt: "Which of the following protocols can be used to securely transfer files over a network?",
    choices: [
      "HTTP",
      "FTP",
      "SMTP",
      "DNS",
      "None of the listed protocols (no secure file transfer protocol is listed)"
    ],
    answer: 4,
    why: "Ordinary HTTP and FTP do not encrypt transferred files by default. SMTP transports email and DNS resolves names; neither supplies the secure file-transfer function requested. FTP must not be confused with FTPS. Suitable examples would be SFTP, SCP, HTTPS, or properly configured FTPS, but none is listed."
  },
  {
    id: 10,
    domain: "01 Network defense and wireless security",
    title: "Question 010",
    type: "single",
    prompt: "Which of the following describes the purpose of a VPN (Virtual Private Network)?",
    choices: [
      "To improve network performance and reduce latency",
      "To segment a network into multiple smaller networks",
      "To provide secure remote access to a private network over the internet",
      "To control and filter network traffic based on predefined policies"
    ],
    answer: 2,
    why: "A remote-access VPN securely connects an authorized remote user to private resources over an untrusted network. It does not guarantee lower latency and is distinct from creating VLANs or ordinary firewall filtering."
  },
  {
    id: 11,
    domain: "01 Network defense and wireless security",
    title: "Question 011",
    type: "single",
    prompt: "What is the primary purpose of a VPN (Virtual Private Network)?",
    choices: [
      "To encrypt email communications",
      "To secure wireless network connections",
      "To establish a secure remote connection over a public network",
      "To protect against malware attacks"
    ],
    answer: 2,
    why: "A secure VPN creates a protected connection across a public network for remote access or site-to-site communication. It does not automatically secure every endpoint or remove malware already present."
  },
  {
    id: 12,
    domain: "01 Network defense and wireless security",
    title: "Question 012",
    type: "single",
    prompt: "What is the purpose of implementing a firewall in a network?",
    choices: [
      "To scan and remove malware from network traffic",
      "To prevent unauthorized physical access to network devices",
      "To control and filter network traffic based on predetermined security policies",
      "To monitor network performance and troubleshoot issues"
    ],
    answer: 2,
    why: "A firewall implements traffic-control rules, such as permitting a required service and denying other connections. It is not a guarantee that all malware will be removed or that physical equipment cannot be accessed."
  },
  {
    id: 13,
    domain: "01 Network defense and wireless security",
    title: "Question 013",
    type: "single",
    prompt: "Which of the following is a common authentication protocol used in wireless networks?",
    choices: ["FTP", "WPA", "SSH", "SMTP"],
    answer: 1,
    why: "WPA is the wireless-security choice among these options. It is a security suite rather than a single authentication protocol; enterprise Wi-Fi commonly uses 802.1X and EAP. FTP, SSH, and SMTP are not the wireless-security family requested."
  },
  {
    id: 14,
    domain: "01 Network defense and wireless security",
    title: "Question 014",
    type: "single",
    prompt: "Which encryption method provides the highest level of security for a wireless SoHo network?",
    choices: ["WPA2", "WEP", "WPA", "TKIP"],
    answer: 0,
    why: "WPA2 configured with AES-CCMP is the strongest listed choice. WEP and WPA/TKIP are obsolete. WPA3 should be preferred when supported, but it is not included among these options."
  },
  {
    id: 15,
    domain: "01 Network defense and wireless security",
    title: "Question 015",
    type: "single",
    prompt: "Which of the following features help to secure a wireless SoHo network from unauthorized access?",
    choices: ["Default admin credentials", "Weak encryption", "MAC filtering", "SSID broadcast"],
    answer: 2,
    why: "MAC filtering is the only listed feature that attempts to restrict which device addresses may connect. It is weak because MAC addresses can be spoofed. Default credentials, weak encryption, and SSID broadcast do not provide strong access protection. Use WPA2-AES or WPA3 and strong credentials in practice."
  },
  {
    id: 16,
    domain: "01 Network defense and wireless security",
    title: "Question 016",
    type: "single",
    prompt: "Which technology is responsible for monitoring network traffic and identifying potential threats?",
    choices: ["IDS", "Firewall", "Server", "IPS"],
    answer: 0,
    why: "An IDS monitors activity and produces alerts when it detects suspicious patterns. An IPS is commonly deployed inline to block traffic as well. Detection is not proof that every attack will be found."
  },
  {
    id: 17,
    domain: "01 Network defense and wireless security",
    title: "Question 017",
    type: "multi",
    chooseCount: 2,
    prompt: "Which protocol uses encryption for secure remote access to network resources? (Select both valid choices)",
    choices: [
      "Point-to-Point Protocol (PPP)",
      "Wireless Equivalent Privacy (WEP)",
      "Internet Protocol Security (IPSec)",
      "Secure Shell (SSH)"
    ],
    answer: [2, 3],
    why: "IPsec protects IP traffic and is widely used in VPNs; SSH encrypts remote administration sessions and supports secure transfers. Both can satisfy this broad question. SSH would be the unique choice only if the question specified remote command-line administration."
  },
  {
    id: 18,
    domain: "01 Network defense and wireless security",
    title: "Question 018",
    type: "single",
    prompt: "What is the purpose of using an application firewall in a cybersecurity setup?",
    choices: [
      "To encrypt network traffic between applications",
      "To perform vulnerability scanning of applications",
      "To increase the speed and performance of applications",
      "To block malicious incoming requests and attacks aimed at the application"
    ],
    answer: 3,
    why: "A web application firewall inspects HTTP application traffic and can block patterns associated with application attacks. It complements secure development, patching, and monitoring rather than replacing them."
  },
  {
    id: 19,
    domain: "01 Network defense and wireless security",
    title: "Question 019",
    type: "multi",
    chooseCount: 3,
    prompt: "You are planning to work from home. Your company requires that you connect to the company network through a VPN. Which three critical functions do VPNs provide to remote workers? (Choose 3)",
    choices: [
      "Confidentiality of information",
      "Authentication of users",
      "WAN management",
      "Integrity of data",
      "Authorization of users",
      "Password management"
    ],
    answer: [0, 1, 3],
    why: "Confidentiality, authentication, and integrity are the three expected core VPN protections. Authorization may also be implemented by a VPN service, but the question asks for three selections and A B D is the conventional protection set. VPNs do not inherently manage every WAN or user password."
  },
  {
    id: 20,
    domain: "01 Network defense and wireless security",
    title: "Question 020",
    type: "single",
    prompt: "You need to transfer configuration files to a router across an unsecured network? Which protocol should you use to encrypt the files in transit?",
    choices: ["HTTPS", "SSH", "TELNET", "TFTP"],
    answer: 1,
    why: "SSH protects router management and supports configuration-file transfers through SFTP or SCP. HTTPS can also encrypt a transfer if the router offers an HTTPS upload/download interface, so A is technically possible. SSH is the best conventional router-management answer; Telnet and TFTP do not encrypt the transfer."
  },
  {
    id: 21,
    domain: "01 Network defense and wireless security",
    title: "Question 021",
    type: "single",
    prompt: "Your home network seems to have slowed down considerably. You look at the home router GUI and notice that an unknown host is attached to the network. What should you do to prevent this specific host from attaching to the network again?",
    choices: [
      "Implement Mac address filtering",
      "Create an IP access control list",
      "Block the host IP address",
      "Change the network SSID"
    ],
    answer: 0,
    why: "A MAC denylist can block that observed address on a basic home router. It is a limited measure because addresses can be changed or spoofed; also remove the device, rotate exposed Wi-Fi credentials, and use strong wireless security."
  },
  {
    id: 22,
    domain: "01 Network defense and wireless security",
    title: "Question 022",
    type: "single",
    prompt: "Which encryption type is commonly used to secure wi-fi networks?",
    choices: [
      "Advanced Encryption Algorithm (AES)",
      "Triple Data Encryption Algorithm (Triple DES)",
      "RSA (Rivest-Shamir-Adleman)",
      "Data Encryption Standard (DES)"
    ],
    answer: 0,
    why: "AES is the Wi-Fi encryption choice. Its correct expansion is Advanced Encryption Standard, even though the supplied option says Algorithm. Modern WPA2 configurations use AES-CCMP; RSA, DES, and Triple DES are not the appropriate modern Wi-Fi choice."
  },
  {
    id: 23,
    domain: "01 Network defense and wireless security",
    title: "Question 023",
    type: "single",
    prompt: "How does a honeypot enhance network security?",
    choices: [
      "It detects and prevents identified threats through real-time packet inspection.",
      "It acts as decoy and diverts malicious traffic away from important systems.",
      "It isolates external-facing services from the Internet and protects them from attack.",
      "It monitors network traffic and sends alerts when potential threats are detected."
    ],
    answer: 1,
    why: "A honeypot attracts interaction with a decoy and creates opportunities to detect or study attacker behavior. It does not guarantee that attackers will avoid production systems; isolation and monitoring are necessary."
  },
  {
    id: 24,
    domain: "01 Network defense and wireless security",
    title: "Question 024",
    type: "single",
    prompt: "What should you create to prevent spoofing of the internal network?",
    choices: ["A DNS record", "An ACL", "A record in the host file", "A NAT rule"],
    answer: 1,
    why: "An anti-spoofing ACL can reject packets with impossible or unauthorized source addresses at a network boundary. NAT translates addresses; DNS and hosts-file records resolve names and do not enforce source-address validation."
  },
  {
    id: 25,
    domain: "01 Network defense and wireless security",
    title: "Question 025",
    type: "single",
    prompt: "A threat actor sets up a rogue access point (AP) at a local café. The rogue AP captures traffic and then forwards the traffic to the café AP. Which type of attack does this scenario describe?",
    choices: ["Man-in-the-middle", "Ransomware", "DDoS", "Reconnaissance"],
    answer: 0,
    why: "The rogue access point relays the victim's traffic through attacker-controlled infrastructure, creating an on-path attack opportunity. Properly authenticated end-to-end encryption can limit exposure even when the network path is hostile."
  },
  {
    id: 26,
    domain: "01 Network defense and wireless security",
    title: "Question 026",
    type: "single",
    prompt: "Which network security technology passively monitors network traffic and compares the captured packet stream with known malicious signatures?",
    choices: ["Proxy Server", "Honeypot", "IPS", "IDS"],
    answer: 3,
    why: "A signature-based IDS observes traffic and alerts on known malicious patterns. An IPS commonly sits inline to block traffic, while a proxy intermediates requests and a honeypot is a decoy target."
  },
  {
    id: 27,
    domain: "01 Network defense and wireless security",
    title: "Question 027",
    type: "single",
    prompt: "A remote worker is visiting a branch office to attend face-to-face meetings. The worker tries to associate their company laptop with the branch wireless access point (WAP) but is unable to do so. What is a possible cause?",
    choices: [
      "The SSID is not broadcasting",
      "The WAP is configured for MAC address filtering",
      "The WAP is using open authentication.",
      "The IP address of the laptop is not correct."
    ],
    answer: 1,
    why: "A MAC allowlist can prevent a visiting laptop from associating if its address is not permitted. A hidden SSID may affect discovery or configuration, so A is also possible in some circumstances. A wrong IP address normally affects communication after association, not wireless association itself."
  },
  {
    id: 28,
    domain: "01 Network defense and wireless security",
    title: "Question 028",
    type: "single",
    prompt: "A restaurant installs a second wireless router that only employees can use. Which statement describes how to securely configure the new router?",
    choices: [
      "Configure the SSID with the same SSID used by the customer router.",
      "Configure the new router to filter IP addresses",
      "Configure a higher signal strength to allow coverage in the parking lot",
      "Configure the SSID with broadcast disabled"
    ],
    answer: 3,
    why: "Disabling SSID broadcast hides the employee network name from casual public discovery, requiring employees to know the SSID to connect. In practice, pair hidden SSIDs with strong WPA2-AES or WPA3 encryption and network isolation from customer traffic."
  },
  {
    id: 29,
    domain: "01 Network defense and wireless security",
    title: "Question 029",
    type: "single",
    prompt: "What should you create to prevent spoofing of the internal network?",
    choices: ["A DNS record.", "A NAT rule", "A record in the host file", "An ACL"],
    answer: 3,
    why: "An anti-spoofing ACL checks whether source addresses are appropriate for the interface or traffic direction. NAT and name-resolution records do not perform that filtering. This answer concerns source-IP spoofing, not every form of impersonation."
  },
  {
    id: 30,
    domain: "01 Network defense and wireless security",
    title: "Question 030",
    type: "single",
    prompt: "Your home network seems to have slowed down considerably. You look at the home router GUI and notice that an unknown host is attached to the network. What should you do to prevent this specific host from attaching to the network again?",
    choices: [
      "Implement MAC address filtering.",
      "Create an IP access control list",
      "Change the network SSID.",
      "Block the host IP address."
    ],
    answer: 0,
    why: "MAC filtering can deny the particular observed hardware address on a basic router, but the address can be spoofed. For lasting protection, remove unauthorized access, change exposed credentials, and enable strong Wi-Fi security."
  },
  {
    id: 31,
    domain: "01 Network defense and wireless security",
    title: "Question 031",
    type: "single",
    prompt: "You need to allow employees to access your company's secure network from their homes. Which type of security should you implement?",
    choices: ["SNMP", "VPN", "BYOD", "IDS"],
    answer: 1,
    why: "A VPN can provide authenticated, encrypted remote access to approved private resources. SNMP is for management, IDS for detection, and BYOD is an ownership/use policy rather than a secure transport mechanism."
  },
  {
    id: 32,
    domain: "01 Network defense and wireless security",
    title: "Question 032",
    type: "single",
    prompt: "You need to transfer configuration files to a router across an unsecured network. Which protocol should you use to encrypt the files in transit?",
    choices: ["TFTP", "HTTP", "SSH", "Telnet"],
    answer: 2,
    why: "SSH protects supported router administration and file-transfer methods such as SFTP or SCP. TFTP, plain HTTP, and Telnet do not encrypt the content by default and are unsuitable for this untrusted path."
  },
  {
    id: 33,
    domain: "01 Network defense and wireless security",
    title: "Question 033",
    type: "single",
    prompt: "You need to filter the websites that are available to employees on the company network. Which type of device should you deploy?",
    choices: ["IPS", "Proxy server", "IDS", "Honeypot"],
    answer: 1,
    why: "A filtering proxy intermediates web requests and applies access policy to destinations or content. IDS reports activity, IPS can block attacks, and a honeypot is a decoy; none is the most direct fit for website-use policy."
  },
  {
    id: 34,
    domain: "01 Network defense and wireless security",
    title: "Question 034",
    type: "single",
    prompt: "Which wireless encryption technology required AES to secure home wireless network?",
    choices: ["WEP", "WPA", "WPA2", "TKIP"],
    answer: 2,
    why: "WPA2 with AES-CCMP provides wireless confidentiality and integrity protection. WEP and original WPA/TKIP are obsolete choices; TKIP is a legacy mechanism rather than the modern AES-based answer."
  },
  {
    id: 35,
    domain: "01 Network defense and wireless security",
    title: "Question 035",
    type: "multi",
    chooseCount: 2,
    prompt: "You are reviewing company remote access procedures and notice that telnet is being used to connect to the corporate database server to check on inventory levels. Which two actions should you take immediately? (choose 2).",
    choices: [
      "Force users to implement secure telnet passwords.",
      "Disable telnet access on the server",
      "Implement SSH access on the server",
      "Reconfigure the server to only accept HTTPS connection"
    ],
    answer: [1, 2],
    why: "Disable Telnet and provide appropriately configured SSH for encrypted remote administration. A stronger Telnet password does not encrypt the session. HTTPS serves a different interface and is not automatically a drop-in CLI replacement."
  },
  {
    id: 36,
    domain: "01 Network defense and wireless security",
    title: "Question 036",
    type: "single",
    prompt: "A hospital needs to implement a system to secure remote access for employees using VPNs. The solution must generate logs for accounting and provide centralized authentication using Active Directory. Which solution will meet the requirements?",
    choices: ["MFA", "SSL VPN", "RADIUS", "NAT"],
    answer: 2,
    why: "RADIUS (Remote Authentication Dial-In User Service) is a centralized AAA protocol commonly integrated with VPN servers and Active Directory (such as Microsoft Network Policy Server) to authenticate remote users and record session accounting logs."
  },
  {
    id: 37,
    domain: "02 Identity access and professional practice",
    title: "Question 037",
    type: "single",
    prompt: "Which of the following statements about multi-factor authentication (MFA) is correct?",
    choices: [
      "MFA is a security measure that requires users to provide two or more forms of identification to gain access to a system or application.",
      "MFA is a security measure that requires users to provide only one form of identification to gain access to a system or application",
      "MFA is a security measure that is no longer recommended due to its complexity and potential for user errors.",
      "MFA is a security measure that only applies to physical access control systems."
    ],
    answer: 0,
    why: "MFA combines at least two different factor categories, such as a password and possession of a security token. Two passwords are still one factor category; simply asking for several pieces of identifying information is not enough."
  },
  {
    id: 38,
    domain: "02 Identity access and professional practice",
    title: "Question 038",
    type: "single",
    prompt: "Which of the following is true about security policies and procedures?",
    choices: [
      "They should be regularly reviewed and updated to reflect changing threats and technologies",
      "They should only be accessible to the IT department.",
      "They should be documented once and never changed.",
      "They should be kept confidential and not shared with employees."
    ],
    answer: 0,
    why: "Policies must stay aligned with business requirements, technology, and threats. Employees need access to the policies relevant to their responsibilities; keeping all policies secret prevents consistent implementation."
  },
  {
    id: 39,
    domain: "02 Identity access and professional practice",
    title: "Question 039",
    type: "single",
    prompt: "Which of the following is a key requirement for conducting a security compliance audit?",
    choices: [
      "A comprehensive understanding of security compliance standards and regulations",
      "A certified auditor with expertise in security compliance",
      "Compliance monitoring tools and systems",
      "A detailed audit plan and checklist"
    ],
    answer: 0,
    why: "An auditor needs to understand the standards and regulations that define the audit criteria. A detailed audit plan and checklist are also important, making D a defensible requirement. The question does not establish a unique mandatory prerequisite."
  },
  {
    id: 40,
    domain: "02 Identity access and professional practice",
    title: "Question 040",
    type: "single",
    prompt: "Which of the following is a security best practice for securing data in the cloud?",
    choices: [
      "Storing sensitive data in clear text",
      "Implementing multi-factor authentication",
      "Allowing unrestricted access to data",
      "Using weak passwords"
    ],
    answer: 1,
    why: "MFA reduces the chance that a stolen password alone can expose cloud data. Permissions, secure configuration, encryption, and monitoring are still needed; MFA does not replace those controls."
  },
  {
    id: 41,
    domain: "02 Identity access and professional practice",
    title: "Question 041",
    type: "single",
    prompt: "What is the purpose of multi-factor authentication?",
    choices: [
      "To provide multiple layers of security by requiring users to provide more than one form of identification",
      "To simplify the login process by only requiring one form of identification",
      "To restrict access to certain users by requiring additional authorization",
      "To prevent unauthorized access by encrypting user credentials"
    ],
    answer: 0,
    why: "MFA requires evidence from different factor categories to reduce dependence on any one credential. It authenticates identity; authorization separately determines which resources an authenticated identity may use."
  },
  {
    id: 42,
    domain: "02 Identity access and professional practice",
    title: "Question 042",
    type: "single",
    prompt: "Which of the following is a best practice for managing security policies and procedures?",
    choices: [
      "Implementing a regular review process for security policies",
      "Relying solely on default security settings",
      "Allowing users to create and manage their own security policies",
      "Not documenting the security policies and procedures"
    ],
    answer: 0,
    why: "Regular reviews keep policies usable and aligned with current risks. Default settings are not a substitute for organization-specific requirements, and undocumented or individually improvised policies cannot be governed consistently."
  },
  {
    id: 43,
    domain: "02 Identity access and professional practice",
    title: "Question 043",
    type: "single",
    prompt: "Which of the following is a best practice for implementing strong password policies within an organization?",
    choices: [
      "Allowing users to choose their own passwords, regardless of complexity",
      "Requiring users to change their password every 90 days",
      "Storing passwords in clear text in a central database",
      "Allowing users to reuse their previous passwords"
    ],
    answer: 1,
    why: "B is the likely legacy intended key, but routine password changes every 90 days are not a current general best practice. NIST SP 800-63B-4 instead emphasizes adequate length, screening compromised values, and changes when compromise is evident."
  },
  {
    id: 44,
    domain: "02 Identity access and professional practice",
    title: "Question 044",
    type: "single",
    prompt: "What is the primary reason for implementing multi-factor authentication in a cloud environment?",
    choices: [
      "To provide an additional layer of security",
      "To simplify the authentication process",
      "To reduce costs",
      "To improve performance"
    ],
    answer: 0,
    why: "MFA adds independent evidence of identity, making password theft alone less useful to an attacker. Its main purpose is reducing unauthorized access, not improving processing speed or reducing cloud costs."
  },
  {
    id: 45,
    domain: "02 Identity access and professional practice",
    title: "Question 045",
    type: "single",
    prompt: "Which of the following is an example of a data security principle?",
    choices: ["Least Privilege", "Session Management", "ARP Spoofing", "Ciphertext"],
    answer: 0,
    why: "Least privilege grants only the permissions required for a task. It limits accidental exposure and the damage a compromised account can cause. Session management is a control area; ARP spoofing is an attack."
  },
  {
    id: 46,
    domain: "02 Identity access and professional practice",
    title: "Question 046",
    type: "single",
    prompt: "Which of the following password policies is considered a best practice?",
    choices: [
      "Requiring passwords to be changed every 5 years",
      "Allowing users to set easily guessable passwords",
      "Enforcing a minimum password length and complexity requirements",
      "Storing passwords in plain text format"
    ],
    answer: 2,
    why: "A minimum length is a useful password-policy requirement, so C is the best available option. Modern NIST guidance does not endorse arbitrary character-mixture requirements or routine periodic changes; it emphasizes sufficient length and compromised-password screening."
  },
  {
    id: 47,
    domain: "02 Identity access and professional practice",
    title: "Question 047",
    type: "single",
    prompt: "What is one of the ethical principles that guide the code of ethics for cybersecurity professionals?",
    choices: ["Impersonation", "Confidentiality", "Anonymity", "Discrimination"],
    answer: 1,
    why: "Confidentiality requires protecting information from unauthorized disclosure. Cybersecurity professionals must respect authorized access and disclosure boundaries; impersonation and discrimination are not professional ethical principles."
  },
  {
    id: 48,
    domain: "02 Identity access and professional practice",
    title: "Question 048",
    type: "single",
    prompt: "Which of the following is NOT a component of AAA?",
    choices: ["Authorization", "Accountability", "Authentication", "Accurate accounting"],
    answer: 1,
    why: "AAA expands to authentication, authorization, and accounting. Accountability is a related objective but is not one of the three terms in the standard expansion. Although D says Accurate accounting rather than simply Accounting, accounting is the relevant AAA function."
  },
  {
    id: 49,
    domain: "02 Identity access and professional practice",
    title: "Question 049",
    type: "single",
    prompt: "Which statement accurately describes the concept of a code of ethics in the cybersecurity field?",
    choices: [
      "A document that articulates ethical standards for cybersecurity professionals.",
      "A set of laws and regulations governing cybersecurity practices.",
      "A framework outlining the steps of a cybersecurity attack.",
      "A compilation of open-source tools for network security."
    ],
    answer: 0,
    why: "A professional code of ethics states expected conduct, including authorization, confidentiality, and avoiding harm. It is distinct from legislation, technical attack frameworks, and a collection of software tools."
  },
  {
    id: 50,
    domain: "02 Identity access and professional practice",
    title: "Question 050",
    type: "single",
    prompt: "Which of the following is a common security control measure used to protect applications from unauthorized access?",
    choices: ["File compression", "Biometric authentication", "Hard disk formatting", "Data anonymization"],
    answer: 1,
    why: "Biometric authentication can verify a user before access is granted. Authorization still determines which application actions that user may perform. The other listed techniques do not authenticate an application user."
  },
  {
    id: 51,
    domain: "02 Identity access and professional practice",
    title: "Question 051",
    type: "single",
    prompt: "Which of the following access control methods is the most secure?",
    choices: [
      "Biometric authentication",
      "Multi-factor authentication",
      "Single-factor authentication",
      "Password-based authentication"
    ],
    answer: 1,
    why: "MFA combines independent authentication factor categories and is generally stronger than a biometric or password used alone. Security depends on implementation; phishing-resistant MFA provides stronger protection against credential phishing."
  },
  {
    id: 52,
    domain: "02 Identity access and professional practice",
    title: "Question 052",
    type: "single",
    prompt: "Which of the following is a key advantage of multifactor authentication?",
    choices: [
      "It allows for anonymous access to systems and resources.",
      "It simplifies the authentication process.",
      "It eliminates the need for strong passwords.",
      "It provides enhanced security by requiring multiple proofs of identity."
    ],
    answer: 3,
    why: "Requiring independent proofs reduces the usefulness of a stolen single credential. MFA does not guarantee anonymity, remove every password requirement, or automatically make login simpler."
  },
  {
    id: 53,
    domain: "02 Identity access and professional practice",
    title: "Question 053",
    type: "single",
    prompt: "Which of the following represents a strong passphrase for securing a wireless SoHo network?",
    choices: ["12345678", "P@ssword!", "CorrectHorseBatteryStaple", "jumpr0pe"],
    answer: 2,
    why: "The long multiword passphrase has a stronger structure than the short or predictable alternatives. However, CorrectHorseBatteryStaple is a famous published example and must not be reused as a real password. Real passphrases should be long, unique, and unpredictably selected."
  },
  {
    id: 54,
    domain: "02 Identity access and professional practice",
    title: "Question 054",
    type: "multi",
    chooseCount: 2,
    prompt: "Which of the following is an example of multifactor authentication? (Select both valid choices)",
    choices: [
      "Using a fingerprint scan only",
      "Using a biometric scan and a passcode",
      "Using a username and password only",
      "Using a smart card and a PIN"
    ],
    answer: [1, 3],
    why: "A biometric plus a passcode combines inherence and knowledge in the introductory factor model. A smart card plus its PIN combines possession and knowledge. Both are MFA examples as worded."
  },
  {
    id: 55,
    domain: "02 Identity access and professional practice",
    title: "Question 055",
    type: "single",
    prompt: "Which network security concept focuses on limiting network access based on user roles and responsibilities?",
    choices: ["Intrusion detection", "Access control", "Vulnerability scanning", "Network segmentation"],
    answer: 1,
    why: "Access control decides which identities may use which resources and actions. Role-based access control assigns permissions through roles reflecting responsibilities. Detection and segmentation support security but do not define role-based authorization."
  },
  {
    id: 56,
    domain: "02 Identity access and professional practice",
    title: "Question 056",
    type: "single",
    prompt: "You need to design your company's password policy to adhere to the National Insitute of standards and Technology (NIST) guidelines for user password security. What is the minimum password length to be consistent with the NIST guidelines?",
    choices: ["4 char", "8 Char", "16 char", "No minimum length"],
    answer: 1,
    why: "Eight characters was the NIST minimum used by the older guidance relevant to this 2024 question. NIST SP 800-63B-4 now requires 15 characters for a password used as the sole factor and allows at least eight when used within MFA. No option gives the exact current single-factor minimum."
  },
  {
    id: 57,
    domain: "02 Identity access and professional practice",
    title: "Question 057",
    type: "multi",
    chooseCount: 2,
    prompt: "Which two passwords follow strong password policy guidelines? (Choose 2)",
    choices: ["1mPressm3!", "Feb121978", "Wh@tareyouDo1ngtoday4", "Fluffy#"],
    answer: [0, 2],
    why: "A and C best satisfy traditional mixed-character password rules compared with a birthdate or short pet name. A is only nine characters, so it does not meet the current NIST single-factor minimum of 15."
  },
  {
    id: 58,
    domain: "02 Identity access and professional practice",
    title: "Question 058",
    type: "single",
    prompt: "You work for a hospital that stores electronic protected heath information (ePHI) in an online portal. Authorized employees can use their mobile devices to access patient ePHI. You need to ensure that employees' mobile devices comply with HIPAA regulations. Which safeguard should you develop and implement?",
    choices: [
      "a policy that requires multi-factor authentication to use the mobile device",
      "a contingency plan",
      "a policy to govern how ePHI is removed from mobile devices",
      "an ownership policy for employees' mobile devices"
    ],
    answer: 2,
    why: "A policy governing removal of ePHI most directly protects sensitive data during device disposal or reuse. MFA and contingency planning are also relevant safeguards, so the broad question does not make C uniquely sufficient for all HIPAA compliance."
  },
  {
    id: 59,
    domain: "02 Identity access and professional practice",
    title: "Question 059",
    type: "single",
    prompt: "Which security assessment of IT systems verifies that PII data is available, accurate, confidential, and accessible only by authorized users?",
    choices: ["Risk framing", "Information assurance", "Workflow management", "Cyber Kill Chain"],
    answer: 1,
    why: "Information assurance concerns maintaining trustworthy information and services, including confidentiality, integrity, and availability. Risk framing establishes context; workflow management and the Cyber Kill Chain serve different purposes."
  },
  {
    id: 60,
    domain: "02 Identity access and professional practice",
    title: "Question 060",
    type: "matching",
    prompt: "Move each framework from the list on the left to correct purpose on the right.",
    leftHeader: "Framework",
    rightHeader: "Correct purpose",
    options: [
      "Protects the personal information of members of the European Union",
      "Protects the healthcare information of individuals",
      "Protects the credit card information of individuals",
      "Protects the educational records of individuals",
      "Protects information about individuals that is stored by federal agencies"
    ],
    rows: [
      { prompt: "GDPR", answer: "Protects the personal information of members of the European Union" },
      { prompt: "HIPAA", answer: "Protects the healthcare information of individuals" },
      { prompt: "PCI-DSS", answer: "Protects the credit card information of individuals" },
      { prompt: "FERPA", answer: "Protects the educational records of individuals" },
      { prompt: "FISMA", answer: "Protects information about individuals that is stored by federal agencies" }
    ],
    why: "GDPR is the best match for the EU personal-data description, while FISMA is the best available match for federal systems. HIPAA, PCI-DSS, and FERPA correspond to health, payment card, and education information."
  },
  {
    id: 61,
    domain: "02 Identity access and professional practice",
    title: "Question 061",
    type: "multi",
    chooseCount: 3,
    prompt: "Your company is creating a BYOD policy to allow employees to join their personal smartphones to the company network. Which three requirements are commonly included in a BYOD policy? (Choose 3.)",
    choices: [
      "Upgrade of data plan to maximum available",
      "Configuration of a strong password",
      "Installation of secure apps only",
      "Encryption of stored confidential corporate data",
      "Deletion of all personal data from the phone",
      "Synchronization of phone lock screen password with network access password"
    ],
    answer: [1, 2, 3],
    why: "BYOD policies commonly require strong device authentication, approved secure applications, and encryption of corporate data. They should define management and selective-removal rights; deleting all personal data or reusing the network password is not a universal requirement."
  },
  {
    id: 62,
    domain: "02 Identity access and professional practice",
    title: "Question 062",
    type: "tf_matrix",
    prompt: "For each statement, select True if the statement adheres to the cybersecurity code of ethics or False if it does not.",
    columnHeader: "Statement",
    answerHeader: "Adheres to code of ethics?",
    rows: [
      { statement: "A security analyst may use a disgruntled employee network credential to monitor behavior", answer: false },
      { statement: "A security analyst may access employee data On a company server if authorized", answer: true },
      { statement: "A security analyst may share sensitive data With unauthorized users", answer: false }
    ],
    why: "The intended answers are F, T, F. Analysts must act within explicit authorization, use approved accounts, and preserve confidentiality. Access through another employee's credentials is not justified merely because the employee is disgruntled."
  },
  {
    id: 63,
    domain: "02 Identity access and professional practice",
    title: "Question 063",
    type: "multi",
    chooseCount: 3,
    prompt: "Which three authentication factors are valid for use in a multifactor authentication scenario? (choose 3)",
    choices: [
      "Something you are",
      "Something you see",
      "Something you know",
      "Something you earn",
      "Something you have",
      "Somethings you do"
    ],
    answer: [0, 2, 4],
    why: "The standard introductory categories are something you know, something you have, and something you are. Multiple checks from one category do not create MFA. Behavioral signals may support security decisions but are outside this question's conventional three-category model."
  },
  {
    id: 64,
    domain: "02 Identity access and professional practice",
    title: "Question 064",
    type: "matching",
    prompt: "Move each framework from the list on the left to the correct purpose on the right.",
    leftHeader: "Framework",
    rightHeader: "Correct purpose",
    options: [
      "Protects the personal information of member of The European Union",
      "Protect the healthcare information of individuals",
      "Protects the credits card information of individuals",
      "Protects the educational records of individuals",
      "Protects information about individuals that is stored by federal agencies"
    ],
    rows: [
      { prompt: "GDPR", answer: "Protects the personal information of member of The European Union" },
      { prompt: "HIPAA", answer: "Protect the healthcare information of individuals" },
      { prompt: "PCI-DSS", answer: "Protects the credits card information of individuals" },
      { prompt: "FERPA", answer: "Protects the educational records of individuals" },
      { prompt: "FISMA", answer: "Protects information about individuals that is stored by federal agencies" }
    ],
    why: "Match GDPR to the EU personal-data description, HIPAA to health information, PCI-DSS to payment card data, FERPA to education records, and FISMA to federal systems."
  },
  {
    id: 65,
    domain: "02 Identity access and professional practice",
    title: "Question 065",
    type: "single",
    prompt: "In order to do online banking, you enter a strong password and then enter the 5-digit code sent to you on your smartphone. Which type of authentication does this situation describe?",
    choices: ["VPN", "Multifactor", "AAA", "RADIUS"],
    answer: 1,
    why: "A password plus a one-time code received on a phone combines knowledge and possession. SMS-based MFA has interception and phishing limitations; a phishing-resistant authenticator can provide stronger protection."
  },
  {
    id: 66,
    domain: "02 Identity access and professional practice",
    title: "Question 066",
    type: "multi",
    chooseCount: 2,
    prompt: "You work for a community health care organization that uses an electronic health record (EHR) system. You have implemented the physical and technical safeguards required by HIPAA. You need to prove that the EHR system is compliant with those safeguards. Which two approaches should you use to verify the system is compliant? (choose 2).",
    choices: [
      "Automatic log-off implementation",
      "Penetration testing",
      "Security awareness training",
      "IT auditing"
    ],
    answer: [1, 3],
    why: "Authorized penetration testing and IT auditing assess whether controls operate as intended. Automatic logoff and awareness training are safeguards, not independent verification methods. These checks contribute evidence and do not by themselves certify full HIPAA compliance."
  },
  {
    id: 67,
    domain: "02 Identity access and professional practice",
    title: "Question 067",
    type: "single",
    prompt: "A security assessment showed that a system administrator accessed files outside of his work hours, listed the commands he executed, and indicated how long he was connected to the system. Which AAA component does this represent?",
    choices: ["Authentication", "Authorization", "Auditing", "Accounting"],
    answer: 3,
    why: "Within the AAA framework (Authentication, Authorization, and Accounting), accounting tracks and records user activity during a session, including connection duration, timestamps, commands executed, and resources accessed."
  },
  {
    id: 68,
    domain: "03 Cryptography and information protection",
    title: "Question 068",
    type: "single",
    prompt: "What is a key principle of securing data in the cloud?",
    choices: [
      "Implementing strong physical security measures",
      "Encrypting data at rest and in transit",
      "Using complex passwords for all cloud users",
      "Limiting access to the cloud from specific IP addresses"
    ],
    answer: 1,
    why: "Encryption at rest protects stored information, while encryption in transit protects information moving between systems. Access controls, physical safeguards, and key management remain necessary alongside encryption."
  },
  {
    id: 69,
    domain: "03 Cryptography and information protection",
    title: "Question 069",
    type: "single",
    prompt: "Which of the following is the most secure and recommended method for storing sensitive user data in a database?",
    choices: [
      "Storing the data in plain text",
      "Using symmetric encryption",
      "Using hashing algorithms",
      "Using asymmetric encryption"
    ],
    answer: 1,
    why: "Symmetric encryption is the best listed way to protect recoverable sensitive records efficiently. If the data means passwords, use salted, computationally expensive password hashing instead."
  },
  {
    id: 70,
    domain: "03 Cryptography and information protection",
    title: "Question 070",
    type: "single",
    prompt: "Which of the following is a principle of data security?",
    choices: ["Encryption", "Firewall", "Intrusion Detection System", "Data Masking"],
    answer: 0,
    why: "Encryption is a common data-protection technique and is the likely intended answer. Data masking is also a protection technique. Strictly, neither is a foundational security principle such as confidentiality, integrity, or least privilege."
  },
  {
    id: 71,
    domain: "03 Cryptography and information protection",
    title: "Question 071",
    type: "single",
    prompt: "Which of the following is a data protection technique that involves the transformation of data into a format that is unreadable to unauthorized users?",
    choices: ["Authentication", "Encryption", "Firewall", "Intrusion Detection System"],
    answer: 1,
    why: "Encryption makes data unintelligible without the appropriate key. Authentication verifies an identity, while firewalls and IDSs control or observe network traffic rather than cryptographically transforming the data."
  },
  {
    id: 72,
    domain: "03 Cryptography and information protection",
    title: "Question 072",
    type: "single",
    prompt: "Which of the following encryption algorithms is considered strong?",
    choices: ["RSA", "MD5", "ROT13", "DES"],
    answer: 0,
    why: "RSA is the strongest listed encryption choice when appropriate key sizes and secure padding are used. MD5 is a broken hash function rather than encryption, ROT13 is weak substitution, and DES has an inadequate key size."
  },
  {
    id: 73,
    domain: "03 Cryptography and information protection",
    title: "Question 073",
    type: "single",
    prompt: "Which encryption method is used to secure data while it is being actively used and processed by an application?",
    choices: ["Asymmetric encryption", "Homomorphic encryption", "Secure Sockets Layer (SSL)", "Hash encryption"],
    answer: 1,
    why: "Homomorphic encryption allows supported calculations to operate on ciphertext. It is a specialized way to protect data during computation, with practical limits; ordinary applications often decrypt data in memory while processing it."
  },
  {
    id: 74,
    domain: "03 Cryptography and information protection",
    title: "Question 074",
    type: "single",
    prompt: "What type of encryption is used to secure data that is stored on a hard drive or other storage media?",
    choices: ["File-based encryption", "Hash encryption", "Symmetric encryption", "Public Key Infrastructure (PKI)"],
    answer: 2,
    why: "Symmetric encryption commonly protects disks and stored files efficiently. File-based encryption in A describes a scope or method that can itself use symmetric encryption, so the alternatives overlap."
  },
  {
    id: 75,
    domain: "03 Cryptography and information protection",
    title: "Question 075",
    type: "single",
    prompt: "Which of the following is a characteristic of weak encryption algorithms?",
    choices: [
      "They support secure communication protocols.",
      "They are susceptible to cryptanalysis attacks.",
      "They are resistant to brute force attacks.",
      "They provide encryption keys with longer bit lengths."
    ],
    answer: 1,
    why: "Weak algorithms may be vulnerable to cryptanalysis, brute force, or structural attacks. A long key is useful only when the algorithm and implementation are also sound; key length alone cannot repair a broken design."
  },
  {
    id: 76,
    domain: "03 Cryptography and information protection",
    title: "Question 076",
    type: "single",
    prompt: "What is the purpose of encryption in network security?",
    choices: [
      "To monitor and detect network attacks",
      "To authenticate and authorize users",
      "To protect the confidentiality and integrity of data during transmission",
      "To prevent unauthorized physical access to network devices"
    ],
    answer: 2,
    why: "Encryption protects confidentiality. Integrity additionally requires authentication, such as an authenticated-encryption mode or a suitable MAC. C is the intended protection-oriented answer."
  },
  {
    id: 77,
    domain: "03 Cryptography and information protection",
    title: "Question 077",
    type: "single",
    prompt: "Which cryptographic technique is used to ensure the integrity of data without the ability to reverse the process?",
    choices: ["Hashing algorithm", "Digital signature", "Asymmetric encryption", "Symmetric encryption"],
    answer: 0,
    why: "A cryptographic hash produces a fixed-length digest and is designed to resist recovery of its input. Comparing a digest to a trusted reference can detect changes."
  },
  {
    id: 78,
    domain: "03 Cryptography and information protection",
    title: "Question 078",
    type: "single",
    prompt: "What is encryption?",
    choices: [
      "A process of converting plaintext into binary code to enhance data accessibility",
      "A process of converting binary code into plaintext to improve data reliability",
      "A process of converting plaintext into ciphertext to protect data confidentiality",
      "A process of converting ciphertext into plaintext to secure data integrity"
    ],
    answer: 2,
    why: "Encryption transforms plaintext into ciphertext using an algorithm and key to protect confidentiality. Decryption reverses that transformation with the appropriate key; simply converting text into binary does not secure it."
  },
  {
    id: 79,
    domain: "03 Cryptography and information protection",
    title: "Question 079",
    type: "single",
    prompt: "What is a digital certificate used for in the context of cybersecurity?",
    choices: ["Encrypting data", "Verifying the identity of an entity", "Creating a secure tunnel", "Decrypting data"],
    answer: 1,
    why: "A digital certificate binds an identity or name to a public key through an issuer's signature. Validation checks the trust chain, name, validity, and relevant status; a certificate alone does not encrypt all application data."
  },
  {
    id: 80,
    domain: "03 Cryptography and information protection",
    title: "Question 080",
    type: "single",
    prompt: "Which technology is responsible for managing cryptographic keys, digital certificates, and providing other security-related services?",
    choices: [
      "Intrusion Detection System (IDS)",
      "Virtual Private Network (VPN)",
      "Public Key Infrastructure (PKI)",
      "Firewall"
    ],
    answer: 2,
    why: "PKI manages trust in public keys through certificates, certificate authorities, and related processes. It supports identity validation and secure key use; a firewall or IDS is not a certificate-management architecture."
  },
  {
    id: 81,
    domain: "03 Cryptography and information protection",
    title: "Question 081",
    type: "single",
    prompt: "Which encryption method uses a single key to both encrypt and decrypt data?",
    choices: ["SSL/TLS", "Symmetric encryption", "Hashing", "Asymmetric encryption"],
    answer: 1,
    why: "Symmetric encryption uses the same secret key for encryption and decryption. Asymmetric cryptography uses a related public/private key pair; hashing is a one-way transformation rather than encryption."
  },
  {
    id: 82,
    domain: "03 Cryptography and information protection",
    title: "Question 082",
    type: "single",
    prompt: "Which of the following is an integral part of the CIA triad in cybersecurity?",
    choices: [
      "Data loss prevention (DLP)",
      "Two-factor authentication (2FA)",
      "Intrusion Detection System (IDS)",
      "Firewall",
      "None of the listed options (no CIA triad member is listed)"
    ],
    answer: 4,
    why: "The CIA triad consists of confidentiality, integrity, and availability. DLP, two-factor authentication, IDS, and firewalls are security controls rather than members of the triad. None of the options is a technically correct answer to the question as written."
  },
  {
    id: 83,
    domain: "03 Cryptography and information protection",
    title: "Question 083",
    type: "single",
    prompt: "Which of the following best describes the concept of data integrity in cybersecurity?",
    choices: [
      "Ensuring data is available for authorized users when needed",
      "Encrypting data to prevent unauthorized modifications",
      "Protecting data from unauthorized access or disclosure",
      "Ensuring data is accurate, consistent, and trustworthy"
    ],
    answer: 3,
    why: "Integrity means protecting the accuracy and completeness of information against unauthorized or improper change. Availability concerns access when needed, and confidentiality concerns preventing unauthorized disclosure."
  },
  {
    id: 84,
    domain: "03 Cryptography and information protection",
    title: "Question 084",
    type: "single",
    prompt: "Which type of encryption protects data while it is being transmitted over a network?",
    choices: [
      "Transport Layer Security (TLS)",
      "Asymmetric encryption",
      "Symmetric encryption",
      "Hash encryption"
    ],
    answer: 0,
    why: "TLS is the protocol specifically designed to protect data in transit, using cryptographic mechanisms including symmetric session encryption. B and C are algorithm families used within secure systems, not the specific transport-protection protocol."
  },
  {
    id: 85,
    domain: "03 Cryptography and information protection",
    title: "Question 085",
    type: "single",
    prompt: "Which macOS security feature encrypts the entire macOS volume?",
    choices: ["Gatekeeper", "FileVault", "XProtect", "System Integrity Protection (SIP)"],
    answer: 1,
    why: "FileVault encrypts the Mac's startup volume and protects stored data when it is locked. Gatekeeper checks application trust, XProtect detects known malware, and SIP restricts changes to protected operating-system areas."
  },
  {
    id: 86,
    domain: "03 Cryptography and information protection",
    title: "Question 086",
    type: "single",
    prompt: "Which data type is protected through hard disk encryption?",
    choices: ["Data in use", "Data in transit", "Data at rest", "Data in process"],
    answer: 2,
    why: "Disk encryption protects data at rest on storage media. Data crossing a network is in transit; data being processed is in use. An unlocked, compromised endpoint can still expose decrypted information."
  },
  {
    id: 87,
    domain: "03 Cryptography and information protection",
    title: "Question 087",
    type: "matching",
    prompt: "Move each definition from the list on the left to the correct CIA Triad term on the right.",
    leftHeader: "CIA Triad term",
    rightHeader: "Correct definition",
    options: [
      "Data should be accessed and read only by authorized users.",
      "Data should never be altered or compromised.",
      "Legitimate requests should have access to data at all times."
    ],
    rows: [
      { prompt: "Confidentiality", answer: "Data should be accessed and read only by authorized users." },
      { prompt: "Integrity", answer: "Data should never be altered or compromised." },
      { prompt: "Availability", answer: "Legitimate requests should have access to data at all times." }
    ],
    why: "Confidentiality restricts disclosure, integrity protects against unauthorized alteration, and availability supports timely reliable access."
  },
  {
    id: 88,
    domain: "03 Cryptography and information protection",
    title: "Question 088",
    type: "single",
    prompt: "The company web server collects information through a form. The form is accessed by using port 80. The form content is transferred to an encrypted database for storage. You are investigating a complaint that the form content has been compromised. What is the cause of the security breach?",
    choices: [
      "The data was transferred to the database using a nonsecure protocol.",
      "The web browser used to access the site was not updated to the latest version.",
      "The website was accessed using HTTP, which is an unencrypted protocol.",
      "The database was compromised"
    ],
    answer: 2,
    why: "Plain HTTP does not encrypt form submissions between browser and server. Encrypting the destination database does not repair that exposed network leg; use correctly configured HTTPS."
  },
  {
    id: 89,
    domain: "03 Cryptography and information protection",
    title: "Question 089",
    type: "matching",
    prompt: "Move each definition from the list on the left to the correct CIA Triad term on the right.",
    leftHeader: "CIA Triad term",
    rightHeader: "Correct definition",
    options: [
      "Data should be accessed and read by Authorized users only.",
      "Data should never be altered or compromised.",
      "Legitimate requests should have access to Data at all times"
    ],
    rows: [
      { prompt: "Confidentiality", answer: "Data should be accessed and read by Authorized users only." },
      { prompt: "Integrity", answer: "Data should never be altered or compromised." },
      { prompt: "Availability", answer: "Legitimate requests should have access to Data at all times" }
    ],
    why: "Confidentiality restricts disclosure, integrity prevents improper alteration, and availability supports timely access."
  },
  {
    id: 90,
    domain: "03 Cryptography and information protection",
    title: "Question 090",
    type: "single",
    prompt: "Which data type is protected through hard disk encryption?",
    choices: ["Data in process", "Data at rest", "Data in transit", "Data in use"],
    answer: 1,
    why: "Full-disk encryption protects stored data at rest, particularly when the device is locked or powered off. It does not alone protect data during network transfer or from malware running in an unlocked user session."
  },
  {
    id: 91,
    domain: "03 Cryptography and information protection",
    title: "Question 091",
    type: "single",
    prompt: "What does hashing provide for the communication?",
    choices: ["Data integrity", "Data encryption", "Data non-repudiation", "Origin authentication"],
    answer: 0,
    why: "Hashing supports integrity checking by producing a digest that changes when the input changes. The reference digest must be trusted; an unkeyed hash by itself does not prove who sent the message or provide non-repudiation."
  },
  {
    id: 92,
    domain: "04 Threats attacks and adversaries",
    title: "Question 092",
    type: "single",
    prompt: "What is a common security threat in which an attacker attempts to overwhelm a targeted system by flooding it with Internet traffic?",
    choices: ["Ransomware", "Distributed Denial of Service (DDoS) attack", "Phishing", "SQL injection"],
    answer: 1,
    why: "A distributed denial-of-service attack uses multiple sources to exhaust a service's capacity or resources. Ransomware extorts victims, phishing deceives users, and SQL injection targets unsafe database queries."
  },
  {
    id: 93,
    domain: "04 Threats attacks and adversaries",
    title: "Question 093",
    type: "single",
    prompt: "What is the purpose of Security Information and Event Management (SIEM) systems?",
    choices: [
      "To analyze network traffic and detect potential security threats.",
      "To centrally collect, store, and analyze logs from various systems to detect and respond to security incidents.",
      "To encrypt sensitive data to protect it from unauthorized access.",
      "To authenticate and authorize users to access network resources."
    ],
    answer: 1,
    why: "A SIEM centralizes logs and correlates events to support threat detection and investigation. It may ingest network alerts, but it is not simply a packet analyzer, encryption service, or access-control system."
  },
  {
    id: 94,
    domain: "04 Threats attacks and adversaries",
    title: "Question 094",
    type: "single",
    prompt: "What is a common vulnerability in cloud-based systems?",
    choices: [
      "Inadequate access controls",
      "Outdated antivirus software",
      "Weak passwords",
      "Lack of network segmentation"
    ],
    answer: 0,
    why: "Inadequate access controls can expose cloud resources and are a broadly applicable cloud-security weakness. Weak passwords, poor segmentation, and outdated protection can also be vulnerabilities."
  },
  {
    id: 95,
    domain: "04 Threats attacks and adversaries",
    title: "Question 095",
    type: "single",
    prompt: "Which security technology uses an agent-based approach to protect endpoints and is designed to detect and prevent malicious activities?",
    choices: [
      "Firewall",
      "Intrusion Prevention System (IPS)",
      "Data Loss Prevention (DLP)",
      "Advanced Malware Protection (AMP)"
    ],
    answer: 3,
    why: "Cisco Advanced Malware Protection, now associated with Cisco Secure Endpoint branding, uses endpoint software to detect and respond to malicious activity."
  },
  {
    id: 96,
    domain: "04 Threats attacks and adversaries",
    title: "Question 096",
    type: "single",
    prompt: "Which of the following is a common security threat that targets web applications?",
    choices: [
      "SQL injection",
      "DNS poisoning",
      "Man-in-the-middle attack",
      "Distributed Denial of Service (DDoS)"
    ],
    answer: 0,
    why: "SQL injection directly targets unsafe handling of database queries in an application. DNS poisoning, on-path attacks, and DDoS can also affect web services, but SQL injection is the most clearly application-specific example among these choices."
  },
  {
    id: 97,
    domain: "04 Threats attacks and adversaries",
    title: "Question 097",
    type: "single",
    prompt: "What is malware?",
    choices: [
      "A form of cyber attack that attempts to gain unauthorized access to a network.",
      "A software program that is designed to damage, disrupt, or gain unauthorized access to a computer system.",
      "A technique used by attackers to obtain sensitive information through deception.",
      "A network of compromised computers used to carry out coordinated attacks."
    ],
    answer: 1,
    why: "Malware is software designed for harmful or unauthorized activity. It includes ransomware, spyware, viruses, and worms. A botnet is a collection of compromised systems rather than the general definition of malware."
  },
  {
    id: 98,
    domain: "04 Threats attacks and adversaries",
    title: "Question 098",
    type: "single",
    prompt: "What does hardening mean in the context of cybersecurity?",
    choices: [
      "Removing all vulnerabilities from a system or network",
      "Implementing cybersecurity policies and regulations",
      "Creating a backup of critical data and configurations",
      "Making a system more resistant to threats and attacks"
    ],
    answer: 3,
    why: "Hardening reduces attack surface through secure configuration, patching, least privilege, and disabling unnecessary services. It improves resistance to attack without guaranteeing that every vulnerability has been eliminated."
  },
  {
    id: 99,
    domain: "04 Threats attacks and adversaries",
    title: "Question 099",
    type: "single",
    prompt: "Which of the following best describes network security?",
    choices: [
      "Ensuring high availability and performance of the network",
      "Securing physical access to network devices",
      "Protecting data from unauthorized access or modifications",
      "Preventing network configuration errors"
    ],
    answer: 2,
    why: "Network security protects information and services through confidentiality, integrity, and availability. Physical security and reliable configuration contribute to that goal but do not alone define its full scope."
  },
  {
    id: 100,
    domain: "04 Threats attacks and adversaries",
    title: "Question 100",
    type: "single",
    prompt: "What is spear phishing?",
    choices: [
      "A physical attack where an unauthorized person gains entry to a restricted area by following closely behind an authorized person.",
      "A form of social engineering attack that uses SMS or text messages to trick victims into revealing sensitive information.",
      "A cyber attack where an attacker manipulates and deceives an individual to reveal sensitive information.",
      "A type of phishing attack that targets specific individuals or organizations."
    ],
    answer: 3,
    why: "Spear phishing targets a particular person, role, or organization with tailored deception. Smishing uses text messages, while tailgating is unauthorized physical entry behind another person."
  },
  {
    id: 101,
    domain: "04 Threats attacks and adversaries",
    title: "Question 101",
    type: "single",
    prompt: "What type of security technique involves setting up a decoy system or network to lure and trap potential attackers?",
    choices: ["Honeypot", "Virtualization", "DMZ", "Proxy"],
    answer: 0,
    why: "A honeypot is a deliberately monitored decoy that attracts or reveals attacker behavior. It must be isolated appropriately and does not replace production controls. A DMZ is a network zone rather than inherently a decoy."
  },
  {
    id: 102,
    domain: "04 Threats attacks and adversaries",
    title: "Question 102",
    type: "single",
    prompt: "Which of the following is an example of a web application vulnerability that can be exploited by an attacker?",
    choices: ["Network latency", "Disk fragmentation", "Buffer overflow", "Cross-site scripting (XSS)"],
    answer: 3,
    why: "XSS is a well-known web vulnerability that allows untrusted script to execute in a browser in the application context. Buffer overflow can also affect native components of a web application, but D is the strongest directly web-specific choice."
  },
  {
    id: 103,
    domain: "04 Threats attacks and adversaries",
    title: "Question 103",
    type: "single",
    prompt: "What are botnets?",
    choices: [
      "An attack that manipulates individuals into revealing sensitive information or performing certain actions.",
      "A network of compromised computers controlled by a central entity to carry out malicious activities.",
      "A form of cyber attack that attempts to gain unauthorized access to a network.",
      "A software program that is designed to damage, disrupt, or gain unauthorized access to a computer system."
    ],
    answer: 1,
    why: "A botnet is a collection of compromised devices controlled for malicious activity such as DDoS or spam. B is the best listed description."
  },
  {
    id: 104,
    domain: "04 Threats attacks and adversaries",
    title: "Question 104",
    type: "single",
    prompt: "Which of the following is a common threat to cybersecurity?",
    choices: ["Software updates", "Data encryption", "User authentication", "Phishing attacks"],
    answer: 3,
    why: "Phishing deceives users into disclosing information or taking harmful actions. Updates, encryption, and authentication are normally protective activities, although attackers can imitate them as part of a lure."
  },
  {
    id: 105,
    domain: "04 Threats attacks and adversaries",
    title: "Question 105",
    type: "single",
    prompt: "What is a denial of service (DoS) attack?",
    choices: [
      "A technique used by attackers to obtain sensitive information through deception.",
      "A software program that is designed to damage, disrupt, or gain unauthorized access to a computer system.",
      "A form of cyber attack that attempts to gain unauthorized access to a network.",
      "An attack that overwhelms a target system with a flood of traffic or requests, rendering it inaccessible to legitimate users."
    ],
    answer: 3,
    why: "A denial-of-service attack makes a service unavailable by exhausting capacity or exploiting a fault. Flooding is one method."
  },
  {
    id: 106,
    domain: "04 Threats attacks and adversaries",
    title: "Question 106",
    type: "multi",
    chooseCount: 2,
    prompt: "What is an attack vector in cybersecurity? (Select both equivalent definitions)",
    choices: [
      "The method used by an attacker to gain unauthorized access",
      "A vulnerability in a system that can be exploited",
      "The path or means through which an attacker can exploit vulnerabilities",
      "The likelihood of a cyber attack taking place"
    ],
    answer: [0, 2],
    why: "Both A and C describe an attack vector: the route or method an attacker uses to reach or exploit a target. B is a vulnerability and D is a likelihood."
  },
  {
    id: 107,
    domain: "04 Threats attacks and adversaries",
    title: "Question 107",
    type: "single",
    prompt: "Which of the following is an example of a network vulnerability?",
    choices: [
      "Encrypting sensitive data",
      "Running outdated and unpatched software",
      "Using a strong password",
      "Implementing a firewall"
    ],
    answer: 1,
    why: "Outdated, unpatched software may contain known exploitable weaknesses. Encryption, strong authentication, and firewalls can reduce risk, though they must be configured and maintained properly."
  },
  {
    id: 108,
    domain: "04 Threats attacks and adversaries",
    title: "Question 108",
    type: "single",
    prompt: "Which of the following is NOT an essential security principle?",
    choices: ["Complexity", "Confidentiality", "Availability", "Integrity"],
    answer: 0,
    why: "The CIA triad consists of confidentiality, integrity, and availability. Complexity is not a member and can make systems harder to secure, although real security designs may contain necessary complexity."
  },
  {
    id: 109,
    domain: "04 Threats attacks and adversaries",
    title: "Question 109",
    type: "single",
    prompt: "Which of the following best describes the concept of defense in depth in cybersecurity?",
    choices: [
      "Utilizing multiple layers of security controls to protect against different types of threats",
      "Running regular vulnerability scans to maintain the integrity of the system",
      "Implementing access controls to ensure availability of critical resources",
      "Encrypting sensitive data to maintain confidentiality"
    ],
    answer: 0,
    why: "Defense in depth uses complementary controls so a failure in one layer does not leave the entire system exposed. It includes people, process, and technology rather than relying on only encryption or one scan."
  },
  {
    id: 110,
    domain: "04 Threats attacks and adversaries",
    title: "Question 110",
    type: "single",
    prompt: "What is the general motivation behind an Advanced Persistent Threat (APT)?",
    choices: ["Publicity", "Random disruption", "Financial gain", "Revenge"],
    answer: 2,
    why: "Financial gain is a possible APT motive and the strongest listed choice. APT campaigns are defined by targeted, sustained access rather than by one universal motive. Espionage and sabotage are also common objectives, but they are not offered."
  },
  {
    id: 111,
    domain: "04 Threats attacks and adversaries",
    title: "Question 111",
    type: "single",
    prompt: "What is a vulnerability in the context of cybersecurity?",
    choices: [
      "An advanced encryption algorithm",
      "A software bug that causes system crashes",
      "A weakness in a system that can be exploited by threats",
      "A security measure that prevents unauthorized access"
    ],
    answer: 2,
    why: "A vulnerability is a weakness that could be exploited to cause harm. A bug can be a vulnerability, but not every bug is exploitable and vulnerabilities also include configuration and process weaknesses."
  },
  {
    id: 112,
    domain: "04 Threats attacks and adversaries",
    title: "Question 112",
    type: "single",
    prompt: "What is an Advanced Persistent Threat (APT)?",
    choices: [
      "A vulnerability in network communication protocols.",
      "A cyberattack that compromises multiple devices simultaneously.",
      "A sophisticated and targeted attack that aims to gain unauthorized access and maintain persistence over a long period.",
      "A type of malware that spreads rapidly through a network."
    ],
    answer: 2,
    why: "An APT is a sustained, targeted campaign that seeks persistent access. It is not defined by how many devices are compromised or by rapid self-propagation, which is associated with worms."
  },
  {
    id: 113,
    domain: "04 Threats attacks and adversaries",
    title: "Question 113",
    type: "single",
    prompt: "What is an insider threat?",
    choices: [
      "A threat posed by an individual with authorized access to an organization's systems and data.",
      "A vulnerability in an organization's network infrastructure.",
      "The accidental disclosure of sensitive information.",
      "A security breach caused by an external attacker."
    ],
    answer: 0,
    why: "An insider threat arises from someone with authorized access, whether harm is deliberate or accidental. It may involve employees, contractors, or partners and is not limited to an outside attacker."
  },
  {
    id: 114,
    domain: "04 Threats attacks and adversaries",
    title: "Question 114",
    type: "single",
    prompt: "What is tailgating in the context of cybersecurity?",
    choices: [
      "A type of phishing attack that targets specific individuals or organizations.",
      "A physical attack where an unauthorized person gains entry to a restricted area by following closely behind an authorized person.",
      "A form of social engineering attack that uses SMS or text messages to trick victims into revealing sensitive information.",
      "A cyber attack where an attacker manipulates and deceives an individual to reveal sensitive information."
    ],
    answer: 1,
    why: "Tailgating occurs when an unauthorized person follows an authorized entrant into a restricted area. It exploits physical access practices rather than a software vulnerability or text-message lure."
  },
  {
    id: 115,
    domain: "04 Threats attacks and adversaries",
    title: "Question 115",
    type: "single",
    prompt: "What is the primary characteristic of an Advanced Persistent Threat (APT) compared to traditional attacks?",
    choices: [
      "APTs are easily detectable by conventional security measures",
      "APTs involve persistent and prolonged attacks on specific targets",
      "APTs are random and indiscriminate in their targets",
      "APTs are primarily aimed at causing immediate damage to systems"
    ],
    answer: 1,
    why: "Persistence and focused targeting distinguish an APT campaign. Such campaigns can attempt to remain unnoticed for long periods and are not necessarily designed for immediate disruption."
  },
  {
    id: 116,
    domain: "04 Threats attacks and adversaries",
    title: "Question 116",
    type: "single",
    prompt: "What is smishing?",
    choices: [
      "A form of social engineering attack that uses SMS or text messages to trick victims into revealing sensitive information.",
      "A physical attack where an unauthorized person gains entry to a restricted area by following closely behind an authorized person.",
      "A type of phishing attack that targets specific individuals or organizations.",
      "A cyber attack where an attacker manipulates and deceives an individual to reveal sensitive information."
    ],
    answer: 0,
    why: "Smishing is phishing delivered through SMS or similar text messages. The message may request credentials, direct a victim to a malicious site, or trick the victim into installing software."
  },
  {
    id: 117,
    domain: "04 Threats attacks and adversaries",
    title: "Question 117",
    type: "single",
    prompt: "Which of the following best describes social engineering?",
    choices: [
      "A method of manipulating individuals to disclose sensitive information",
      "A type of malware attack",
      "A physical security control",
      "A network security protocol"
    ],
    answer: 0,
    why: "Social engineering manipulates people into disclosing information or performing actions that benefit an attacker. It may use impersonation, urgency, authority, or trust and need not involve malware."
  },
  {
    id: 118,
    domain: "04 Threats attacks and adversaries",
    title: "Question 118",
    type: "single",
    prompt: "Which malicious activity is NOT typically associated with cyber attacks?",
    choices: ["Phishing", "Malware", "Data encryption", "Denial of Service (DoS)"],
    answer: 2,
    why: "Encryption is normally protective, unlike phishing, malware, and denial of service. Attackers can also misuse encryption in ransomware, so C is the best ordinary-use answer."
  },
  {
    id: 119,
    domain: "04 Threats attacks and adversaries",
    title: "Question 119",
    type: "single",
    prompt: "What is a man-in-the-middle attack?",
    choices: [
      "An attack that intercepts and manipulates communication between two parties.",
      "An attack that exploits vulnerabilities in a device's software.",
      "An attack that targets Internet of Things devices.",
      "An attack where an insider intentionally releases sensitive information."
    ],
    answer: 0,
    why: "An on-path or man-in-the-middle attacker intercepts communication and may alter or relay it. Correctly validated authenticated TLS helps protect against this."
  },
  {
    id: 120,
    domain: "04 Threats attacks and adversaries",
    title: "Question 120",
    type: "single",
    prompt: "Which of the following best describes an Advanced Persistent Threat (APT)?",
    choices: [
      "An unintentional and harmless interaction with a computer system",
      "A security incident caused by human error or negligence",
      "A targeted cyber attack that aims to gain unauthorized access to sensitive information",
      "A type of malware designed to disrupt computer networks"
    ],
    answer: 2,
    why: "C is the closest option because an APT is targeted and seeks unauthorized access. The definition is incomplete without sustained persistence over time."
  },
  {
    id: 121,
    domain: "04 Threats attacks and adversaries",
    title: "Question 121",
    type: "matching",
    prompt: "You need to diagram an intrusion event by using the Diamond Model. Move each event detail to the correct location in the diagram.",
    leftHeader: "Diamond Model Element",
    rightHeader: "Event detail",
    options: [
      "Ransomware Group",
      "Email Server, Domain Name",
      "Phishing Email, Malware",
      "Customer and Product Databases"
    ],
    rows: [
      { prompt: "Adversary", answer: "Ransomware Group" },
      { prompt: "Infrastructure", answer: "Email Server, Domain Name" },
      { prompt: "Capability", answer: "Phishing Email, Malware" },
      { prompt: "Victim", answer: "Customer and Product Databases" }
    ],
    why: "The Diamond Model connects adversary, capability, infrastructure, and victim. The ransomware group is the adversary; phishing and malware are capabilities; the email server and domain support delivery; the customer and product databases are victim assets."
  },
  {
    id: 122,
    domain: "04 Threats attacks and adversaries",
    title: "Question 122",
    type: "single",
    prompt: "How do threat actors launch ransomware attacks on organizations?",
    choices: [
      "They deface an organization's public-facing website.",
      "They lock data and deny access to the data until they receive money.",
      "They implant malware to collect data from the corporation's financial system.",
      "They secretly spy on employees and collect employees' personal information."
    ],
    answer: 1,
    why: "Ransomware commonly encrypts or locks resources and demands payment; some campaigns also steal data and threaten disclosure."
  },
  {
    id: 123,
    domain: "04 Threats attacks and adversaries",
    title: "Question 123",
    type: "matching",
    prompt: "Move each scenario to the correct type of attacker.",
    leftHeader: "Attacker type",
    rightHeader: "Scenario",
    options: [
      "Tries to profit from personal data gained by spamming companies or individuals",
      "Works in conjunction with a government to promote its agenda",
      "Works as a company contractor who installs malware on a server",
      "Interferes in a government election to promote a self-defined sense of justice"
    ],
    rows: [
      { prompt: "Cyber criminal", answer: "Tries to profit from personal data gained by spamming companies or individuals" },
      { prompt: "State-sponsored attacker", answer: "Works in conjunction with a government to promote its agenda" },
      { prompt: "Insider threat", answer: "Works as a company contractor who installs malware on a server" },
      { prompt: "Hacktivist", answer: "Interferes in a government election to promote a self-defined sense of justice" }
    ],
    why: "Financially motivated cybercriminals seek profit, state-sponsored actors support state objectives, insiders abuse legitimate access, and hacktivists pursue ideological goals."
  },
  {
    id: 124,
    domain: "04 Threats attacks and adversaries",
    title: "Question 124",
    type: "single",
    prompt: "An employee accidentally sends an email containing sensitive corporate information to an external email address. Which type of threat does this scenario describe?",
    choices: ["Insider", "Logic bomb", "Malware", "Phishing"],
    answer: 0,
    why: "An employee's accidental disclosure is an unintentional insider incident because the person had legitimate access. Insider threats do not require malicious intent."
  },
  {
    id: 125,
    domain: "04 Threats attacks and adversaries",
    title: "Question 125",
    type: "single",
    prompt: "A client cannot connect to the corporate web server. You discover a large number of half-open TCP connections to the server. What should you do?",
    choices: [
      "Take action to stop the TCP SYN flood attack.",
      "Ignore the half-open connections because this is a normal part of the TCP three-way handshake",
      "Flush the DNS cache information.",
      "Change the connection protocol from HTTP to HTTPS."
    ],
    answer: 0,
    why: "Large numbers of incomplete TCP handshakes suggest a SYN flood exhausting connection resources. Investigate and apply appropriate protections such as SYN cookies, rate limits, and upstream filtering."
  },
  {
    id: 126,
    domain: "04 Threats attacks and adversaries",
    title: "Question 126",
    type: "single",
    prompt: "The employees in the accounting department of a company receive an email about the latest federal regulations. The email contains a hyperlink to register for a webinar that provides the latest updates on financial security. The webinar is hosted by a government agency. As a security officer, you notice that the hyperlink points to an unknown party. Which type of cybersecurity threat should you investigate?",
    choices: ["Spear phishing", "Smishing", "Ransomware", "Vishing"],
    answer: 0,
    why: "The message targets a particular department with a relevant lure and a misleading registration link, making spear phishing the best description. Smishing uses text messages; vishing uses voice communication."
  },
  {
    id: 127,
    domain: "04 Threats attacks and adversaries",
    title: "Question 127",
    type: "single",
    prompt: "Which classification of security alert is the greatest threat to an organization because it represents undetected exploits?",
    choices: ["False negative", "False positive", "True negative", "True positive"],
    answer: 0,
    why: "A false negative means malicious activity occurred but the detector failed to flag it. False positives are benign events wrongly alerted on, while true positives and true negatives are correct classifications."
  },
  {
    id: 128,
    domain: "04 Threats attacks and adversaries",
    title: "Question 128",
    type: "single",
    prompt: "A corporation hires a group of experienced cyber criminals to create a prolonged and in-depth presence on the network of a competitor. This presence will allow the corporation to steal or sabotage. Which type of attack does this scenario describe?",
    choices: ["Ransomware", "Man-in-the-middle", "APT", "DDoS"],
    answer: 2,
    why: "The attackers seek sustained access for theft or sabotage, matching an APT campaign. APT describes targeted persistence; ransomware, on-path interception, and DDoS describe different behaviors or effects."
  },
  {
    id: 129,
    domain: "04 Threats attacks and adversaries",
    title: "Question 129",
    type: "single",
    prompt: "Several employees complain that the company intranet site is no longer accepting their login information. You attempt to connect by using the URL and notice some misspellings on the site. When you connect by using IP address the site functions normally. What should you do?",
    choices: [
      "Verify the accuracy of the entry for the site in the local DNS server.",
      "Take the company web portal offline immediately",
      "Update the web server software to the latest version",
      "Restore a backup copy of the authentication database."
    ],
    answer: 0,
    why: "A name that resolves to a suspicious site while the expected server behaves normally suggests incorrect or poisoned DNS data. Check resolution and trusted DNS records first."
  },
  {
    id: 130,
    domain: "04 Threats attacks and adversaries",
    title: "Question 130",
    type: "single",
    prompt: "A security analyst discovers that a hacker was able to gain root access to an enterprise Linux server. The hacker accessed the server as a guest, used a program to bypass the root password and then killed essential processes as the root user. Which type of endpoint attack is this?",
    choices: ["Buffer overflow", "DDoS", "Privilege escalation", "Brute force"],
    answer: 2,
    why: "The attacker moves from guest privileges to root privileges, which is privilege escalation. A buffer overflow might enable that change, but no overflow is established by the scenario."
  },
  {
    id: 131,
    domain: "04 Threats attacks and adversaries",
    title: "Question 131",
    type: "single",
    prompt: "Which activity by an adversary is an example of an exploit that is attempting to gain credentials?",
    choices: [
      "Installing a backdoor in order to enable two-way communication with the device",
      "Sending an email with a link to a fictitious web portal login page",
      "Obtaining a directory listing of files located on the web database server",
      "Executing a remote port scan of all of the enterprise-registered IP addresses"
    ],
    answer: 1,
    why: "A fake login portal sent in a deceptive email attempts credential phishing. Reconnaissance and directory listing may gather information but do not directly solicit a user's authentication secret."
  },
  {
    id: 132,
    domain: "04 Threats attacks and adversaries",
    title: "Question 132",
    type: "single",
    prompt: "Customers of an online shopping store are complaining that they cannot visit the website. As an IT technician, you restart the website. After 30 minutes, the website crashes again. Which type of cybersecurity threat should you investigate?",
    choices: ["Spear phishing", "Ransomware", "Denial of service", "Social engineering"],
    answer: 2,
    why: "Repeated website unavailability can result from denial of service, but crashes can also come from faults or ordinary capacity problems. C is the most relevant listed threat to investigate."
  },
  {
    id: 133,
    domain: "04 Threats attacks and adversaries",
    title: "Question 133",
    type: "single",
    prompt: "A security administrator is implementing defense-in-depth. Which set of solutions applies protections across each layer of the defense-in-depth approach?",
    choices: [
      "Strong passwords, access controls, MFA, Identity and access management (IAM)",
      "Identity and access management (IAM), encryption, IPS/IDS, and endpoint detection and response (EDR) solutions",
      "IPS/IDS, endpoint detection and response (EDR) solutions, strong passwords, firewall",
      "IPS/IDS, antivirus/anti-malware, firewall, and endpoint detection and response (EDR) solutions"
    ],
    answer: 1,
    why: "Option B spans distinct security layers: identity and access (IAM), data protection (encryption), network perimeter (IPS/IDS), and host endpoint (EDR)."
  },
  {
    id: 134,
    domain: "05 Endpoint tools and troubleshooting",
    title: "Question 134",
    type: "single",
    prompt: "How does sandboxing help with the analysis of malware?",
    choices: [
      "It allows suspicious application to run in a safe and isolated testing environment",
      "It specifies the applications that are authorized for use on the network",
      "it restricts traffic from passing from one network to another",
      "it defines the suspicious or malicious applications that should be blocked"
    ],
    answer: 0,
    why: "A sandbox runs suspicious code in a controlled, isolated environment so its behavior can be observed. It reduces exposure but does not guarantee perfect containment or detection."
  },
  {
    id: 135,
    domain: "05 Endpoint tools and troubleshooting",
    title: "Question 135",
    type: "single",
    prompt: "Why is it necessary to update firmware to the latest version?",
    choices: [
      "To patch firmware in the kernel of the operating system",
      "To support the latest operating systems and applications",
      "To correct security holes and weaknesses",
      "To explore new hardware features"
    ],
    answer: 2,
    why: "Firmware updates can fix vulnerabilities in device code. Updates may also improve compatibility and features, but correcting known security weaknesses is the security reason emphasized here."
  },
  {
    id: 136,
    domain: "05 Endpoint tools and troubleshooting",
    title: "Question 136",
    type: "single",
    prompt: "Which Windows app is a command line interface that includes a sophisticated scripting language used to automate windows tasks?",
    choices: ["PowerShell", "Vim", "Microsoft Management Console", "MS.DOS"],
    answer: 0,
    why: "PowerShell is a command shell and scripting environment used to automate Windows administration. MMC hosts graphical management tools, Vim is a text editor, and MS-DOS is not the modern Windows automation environment described."
  },
  {
    id: 137,
    domain: "05 Endpoint tools and troubleshooting",
    title: "Question 137",
    type: "single",
    prompt: "A contractor is building a new home for a client. The client decides to install several IoT devices. What should the client do to ensure that the smart home is less vulnerable to attacks?",
    choices: [
      "Buy IoT devices with the highest radio frequency for connecting to WiFi.",
      "Enable the SSID broadcast feature on the wireless router.",
      "Connect the IoT devices to different wireless APs.",
      "Update the firmware on the IoT devices regularly"
    ],
    answer: 3,
    why: "Firmware updates address known IoT vulnerabilities when supported by the vendor. Segmentation, unique credentials, and disabling unnecessary access provide additional protection."
  },
  {
    id: 138,
    domain: "05 Endpoint tools and troubleshooting",
    title: "Question 138",
    type: "matching",
    prompt: "You are using a Linux workstation to gather information that will assist in uncovering vulnerabilities on the local LAN. Match each tool to its function.",
    leftHeader: "Tool / Command",
    rightHeader: "Function",
    options: [
      "Captures IP packets in a .pcap file for later analysis",
      "Scans a domain or network to identify devices and open ports",
      "Lists all current TCP and UDP connections on the local system",
      "Provides DNS information including IP address to domain name mapping"
    ],
    rows: [
      { prompt: "tcpdump", answer: "Captures IP packets in a .pcap file for later analysis" },
      { prompt: "nmap", answer: "Scans a domain or network to identify devices and open ports" },
      { prompt: "netstat -a", answer: "Lists all current TCP and UDP connections on the local system" },
      { prompt: "nslookup", answer: "Provides DNS information including IP address to domain name mapping" }
    ],
    why: "tcpdump captures packets; nmap discovers hosts and services; netstat -a lists active connections and listening sockets; nslookup queries DNS."
  },
  {
    id: 139,
    domain: "05 Endpoint tools and troubleshooting",
    title: "Question 139",
    type: "single",
    prompt: "You are reviewing the Application log on a Windows computer. You see an event with an error-level message as shown. What can you determine about the application that generated the event message?",
    choices: [
      "The application experienced a significant problem that caused it to fail.",
      "The application recovered from an event without loss of functionality.",
      "The application is currently running much slower than expected",
      "The application loaded and ran successfully without issues"
    ],
    answer: 0,
    why: "An Error event indicates a significant problem affecting an application operation. A is the closest listed description, but severity alone does not prove that the entire application crashed or terminated."
  },
  {
    id: 140,
    domain: "05 Endpoint tools and troubleshooting",
    title: "Question 140",
    type: "single",
    prompt: "A system on your network is experiencing slower than usual response times. In order to gather information about the status of the system, you issue the netstat -l command to display all of the TCP ports that are in the listening state. What does the Listening state indicate about these ports?",
    choices: [
      "The state of the connection on the ports is unknown.",
      "The remote end disconnected and the ports are closing.",
      "The ports are open on the system and are waiting for connections.",
      "The ports are actively connected to another system or process."
    ],
    answer: 2,
    why: "A listening socket is waiting for incoming connections rather than already exchanging data with another system."
  },
  {
    id: 141,
    domain: "05 Endpoint tools and troubleshooting",
    title: "Question 141",
    type: "single",
    prompt: "What enables the network security team to keep track of the operating system version, security updates, and patches on end user's devices?",
    choices: [
      "Business continuity planning",
      "Asset management",
      "Incident management",
      "Security policies and procedures"
    ],
    answer: 1,
    why: "Asset management maintains an inventory of devices, software versions, ownership, and patch status. Reliable inventory helps identify vulnerable systems."
  },
  {
    id: 142,
    domain: "05 Endpoint tools and troubleshooting",
    title: "Question 142",
    type: "single",
    prompt: "You are a security technician. You just completed a full scan of a Windows 10 PC. Where should you go to view the scan result?",
    choices: [
      "Windows Task Manager",
      "Windows System Logs",
      "Windows Application Logs",
      "Windows Security"
    ],
    answer: 3,
    why: "Windows Security shows Microsoft Defender scan status and protection history. Task Manager shows running processes and resource use; general application or system logs are not the primary UI for reviewing a Defender scan."
  },
  {
    id: 143,
    domain: "05 Endpoint tools and troubleshooting",
    title: "Question 143",
    type: "multi",
    chooseCount: 2,
    prompt: "Several staff members are experiencing unexplained computer crashes and many unwanted pop-up messages. Which two actions should you take immediately to address the problem without impacting data? (choose 2)",
    choices: [
      "Reinstall Windows on the affected workstations",
      "Deploy a policy to install and automatically update antivirus and anti-malware software.",
      "Scan affected workstations and remove malware.",
      "Configure the network firewall to block malware from entering the internal network."
    ],
    answer: [1, 2],
    why: "Updating anti-malware protection and scanning affected hosts address suspected infection without immediately erasing user data. Isolate affected devices when needed and preserve evidence."
  },
  {
    id: 144,
    domain: "05 Endpoint tools and troubleshooting",
    title: "Question 144",
    type: "single",
    prompt: "A cybersecurity analyst is investigating an unknown executable file discovered on a Linux desktop computer. The analyst enters the following command in the terminal: ls -l. What is the purpose of this command?",
    choices: [
      "To display the content of a text file",
      "To open a text editor",
      "To display the file permission and ownership of the executable file",
      "To navigate to the folder that is passed as an argument to the command."
    ],
    answer: 2,
    why: "ls -l displays a long listing with file type, permissions, owner, group, size, and timestamps. It does not execute the file, display its contents, open an editor, or change the current directory."
  },
  {
    id: 145,
    domain: "05 Endpoint tools and troubleshooting",
    title: "Question 145",
    type: "single",
    prompt: "After an administrator installs an operating system update on a laptop, the laptop user can no longer print to their wireless printer. What should solve the issue?",
    choices: [
      "Check for patches for wireless printers.",
      "Reinstall the same service pack.",
      "Install a new device driver for the wireless printer",
      "Update the firmware on the laptop"
    ],
    answer: 2,
    why: "An operating-system update can make an existing printer driver incompatible. Installing a supported current driver addresses that likely software-interface problem."
  },
  {
    id: 146,
    domain: "05 Endpoint tools and troubleshooting",
    title: "Question 146",
    type: "matching",
    prompt: "Move each Windows host log type from the list on the left to the correct description on the right.",
    leftHeader: "Windows Log Type",
    rightHeader: "Description",
    options: [
      "Contain events that are received from Programs running on the device",
      "Record information about software Installation and operating system updates",
      "List events generated by the operation of Hardware, drivers, and processes",
      "Record the success or failure of audit Policy events"
    ],
    rows: [
      { prompt: "Application logs", answer: "Contain events that are received from Programs running on the device" },
      { prompt: "Setup logs", answer: "Record information about software Installation and operating system updates" },
      { prompt: "System logs", answer: "List events generated by the operation of Hardware, drivers, and processes" },
      { prompt: "Security logs", answer: "Record the success or failure of audit Policy events" }
    ],
    why: "Application logs contain program events; Setup logs concern installation and setup; System logs concern operating-system components, drivers, and services; Security logs record audited security events."
  },
  {
    id: 147,
    domain: "06 Vulnerability assessment and risk",
    title: "Question 147",
    type: "single",
    prompt: "What is the primary purpose of running a vulnerability scan on your network?",
    choices: [
      "to automatically prioritize security weaknesses for immediate remediation",
      "to correlate event logs on multiple servers in order to generate intrusion alerts.",
      "To identify and document the locations of customer and financial databases",
      "To determine whether systems are subject to CVEs that could be exploited by adversaries"
    ],
    answer: 3,
    why: "A vulnerability scan identifies potential weaknesses, including applicable known CVEs and configuration problems. Findings must be validated and prioritized."
  },
  {
    id: 148,
    domain: "06 Vulnerability assessment and risk",
    title: "Question 148",
    type: "multi",
    chooseCount: 2,
    prompt: "You are collecting data after a suspected intrusion on the local LAN. You need to capture incoming IP packets to a file for an investigator to analyze. Which two tools should you use? (Choose 2.)",
    choices: ["Nmap", "Wireshark", "netstat", "tcpdump"],
    answer: [1, 3],
    why: "Wireshark and tcpdump capture packets and can save them for later analysis. Nmap primarily discovers hosts and services; netstat displays local connection information rather than recording packet contents."
  },
  {
    id: 149,
    domain: "06 Vulnerability assessment and risk",
    title: "Question 149",
    type: "single",
    prompt: "You are going to perform a penetration test on a company LAN. As part of your preparation, you access the company's websites, view webpage source code, and run internet searches to uncover domain information. You also use social media to gather details about the company and its employees. Which type of reconnaissance is this?",
    choices: ["Offline", "Active", "Invasive", "Passive"],
    answer: 3,
    why: "Public-source research, social-media review, and domain-information gathering are commonly classified as passive reconnaissance."
  },
  {
    id: 150,
    domain: "06 Vulnerability assessment and risk",
    title: "Question 150",
    type: "multi",
    chooseCount: 2,
    prompt: "Which two basic metrics should be taken into consideration when assessing a severity to a vulnerability during an assessment? (choose 2)",
    choices: [
      "The age of the hardware running the software that contains the vulnerability",
      "The likelihood that an adversary can and will exploit the vulnerability",
      "The time involved in choosing replacement software to replace older systems",
      "The impacts that an exploit of the vulnerability will have on the organization"
    ],
    answer: [1, 3],
    why: "Likelihood and organizational impact are core risk-assessment considerations. They inform prioritization alongside technical severity and exposure."
  },
  {
    id: 151,
    domain: "06 Vulnerability assessment and risk",
    title: "Question 151",
    type: "sequence",
    stepsCount: 4,
    prompt: "You need to manage security risks at your company. In which order should you complete the actions?",
    choices: [
      "Identify the risks",
      "Prioritize the risks.",
      "Implement a response",
      "Monitor results."
    ],
    answer: [0, 1, 2, 3],
    why: "First identify risks, then evaluate and prioritize them, implement appropriate treatment, and monitor the result. Monitoring can reveal changing conditions that require another assessment, so risk management is iterative."
  },
  {
    id: 152,
    domain: "06 Vulnerability assessment and risk",
    title: "Question 152",
    type: "multi",
    chooseCount: 2,
    prompt: "Your manager asks you to review the output of some vulnerability scans and report anything that may require escalation. Which two findings should you report for further investigation as potential security vulnerabilities? (Choose 2.)",
    choices: ["Encrypted passwords", "Disabled firewalls", "Open ports", "SSH packets"],
    answer: [1, 2],
    why: "A disabled firewall and unexpected open ports merit investigation. An open port is not automatically a vulnerability: establish whether the service is necessary, authorized, patched, and exposed appropriately."
  },
  {
    id: 153,
    domain: "06 Vulnerability assessment and risk",
    title: "Question 153",
    type: "single",
    prompt: "You notice that a new CVE has been shared to an email group that you belong to. What should you do first with the CVE?",
    choices: [
      "Record the CVE as part of the disaster recovery plan.",
      "Research measures to prevent the CVE from attacking the network.",
      "Add the CVE to the firewall rules for your organization.",
      "Look up details of the vulnerability to determine whether it applies to your network"
    ],
    answer: 3,
    why: "A CVE identifier refers to a documented vulnerability. First compare affected products, versions, and conditions with your inventory; only then choose relevant mitigation."
  },
  {
    id: 154,
    domain: "06 Vulnerability assessment and risk",
    title: "Question 154",
    type: "multi",
    chooseCount: 2,
    prompt: "Your supervisor suspects that someone is attempting to gain access to a Windows computer by guessing user account IDs and passwords. The supervisor asks you to use the Windows Event Viewer security logs to verify the attempts. Which two audit policy events provide information to determine whether someone is using invalid credentials to attempt to log in to the computer? (Choose 2.)",
    choices: [
      "Object access failure",
      "Account lockout success",
      "Account logon failure",
      "Account logoff success"
    ],
    answer: [1, 2],
    why: "Failed logon or credential-validation events and account-lockout evidence help identify password guessing. Account lockout success is a successful audit record of a lockout (event 4740), and failed logon is event 4625."
  },
  {
    id: 155,
    domain: "06 Vulnerability assessment and risk",
    title: "Question 155",
    type: "single",
    prompt: "Your supervisor tells you that you will participate in a CVSS assessment. What will you be doing?",
    choices: [
      "Performing penetration tests on internal network devices and end system",
      "Interviewing users to determine their level of cybersecurity awareness",
      "Evaluating end system security and scoring software vulnerabilities",
      "Analyzing host logs to identify abnormal activities"
    ],
    answer: 2,
    why: "CVSS provides a standardized way to describe and score vulnerability severity. It does not perform a penetration test or measure awareness, and its score is an input to risk prioritization."
  },
  {
    id: 156,
    domain: "06 Vulnerability assessment and risk",
    title: "Question 156",
    type: "single",
    prompt: "While conducting a risk evaluation at your company, you identify risks that are related to the web server located in the office. The risks include hardware and software failure as well as web service interruption caused by cyber attacks. You recommend purchasing insurance and hiring another organization to maintain the web server to help mitigate the risks. Which risk strategy is this?",
    choices: ["Risk reduction", "Risk avoidance", "Risk acceptance", "Risk transfer"],
    answer: 3,
    why: "Insurance transfers some financial consequences to an insurer. Outsourcing can share or transfer responsibilities, though the organization retains accountability and residual risk."
  },
  {
    id: 157,
    domain: "06 Vulnerability assessment and risk",
    title: "Question 157",
    type: "single",
    prompt: "You are working with the senior administration team to identify potential risks. Which phase of risk management are you in?",
    choices: [
      "Choosing risk strategies",
      "Measuring residual risk",
      "Mitigating risks",
      "Determining a risk profile"
    ],
    answer: 3,
    why: "Identifying relevant threats, assets, and exposures contributes to building a risk profile. Selecting treatments and measuring residual risk follow assessment."
  },
  {
    id: 158,
    domain: "06 Vulnerability assessment and risk",
    title: "Question 158",
    type: "matching",
    prompt: "Move each cybersecurity tool to the correct location on the Vulnerability Management Process diagram.",
    leftHeader: "Process Stage",
    rightHeader: "Cybersecurity tool",
    options: [
      "Nmap; Nessus Scanner",
      "CVSS",
      "Windows Auto Update; Patch Management Software"
    ],
    rows: [
      { prompt: "Discover", answer: "Nmap; Nessus Scanner" },
      { prompt: "Prioritize", answer: "CVSS" },
      { prompt: "Remediate", answer: "Windows Auto Update; Patch Management Software" }
    ],
    why: "Nmap helps discover hosts and services, Nessus scans for vulnerabilities, CVSS supports severity prioritization, and update or patch tools remediate weaknesses."
  },
  {
    id: 159,
    domain: "06 Vulnerability assessment and risk",
    title: "Question 159",
    type: "single",
    prompt: "Your organization's SIEM system alerts you that users are connecting to an unusual URL. You need to determine whether the URL is malicious and what type of threat it represents. What should you do?",
    choices: [
      "Submit the URL to a threat intelligence portal for analysis",
      "Ask users why they visited the website.",
      "Visit the URL to determine whether the website is legitimate",
      "Block the URL by placing it on the network block list."
    ],
    answer: 0,
    why: "A trusted threat-intelligence service can help analyze a suspicious URL without visiting it directly from a normal workstation."
  },
  {
    id: 160,
    domain: "06 Vulnerability assessment and risk",
    title: "Question 160",
    type: "matching",
    prompt: "Move each cybersecurity term from the list on the left to the correct description on the right.",
    leftHeader: "Term",
    rightHeader: "Description",
    options: [
      "People, property, or data",
      "An action that causes a negative impact",
      "The potential for loss, damage, or destruction",
      "A weakness that potentially exposes Organizations to cyber attacks"
    ],
    rows: [
      { prompt: "Asset", answer: "People, property, or data" },
      { prompt: "Threat", answer: "An action that causes a negative impact" },
      { prompt: "Risk", answer: "The potential for loss, damage, or destruction" },
      { prompt: "Vulnerability", answer: "A weakness that potentially exposes Organizations to cyber attacks" }
    ],
    why: "These are the intended matches for asset, threat, risk, and vulnerability."
  },
  {
    id: 161,
    domain: "06 Vulnerability assessment and risk",
    title: "Question 161",
    type: "single",
    prompt: "Which activity is an example of active reconnaissance performed during a penetration test?",
    choices: [
      "Using a browser to view the HTTP source code of company webpages",
      "Gathering employee information from available web directories and social media",
      "Performing an Nmap port scan on the LAN to determine types of connected devices and open ports",
      "Searching the WHOIS database for the owner and technical contact information for a domain."
    ],
    answer: 2,
    why: "An Nmap port scan sends probes to target systems, making it active reconnaissance. WHOIS and social-media research use public information."
  },
  {
    id: 162,
    domain: "06 Vulnerability assessment and risk",
    title: "Question 162",
    type: "multi",
    chooseCount: 2,
    prompt: "Which two basic metrics should be taken into consideration when assigning a severity to a vulnerability during an assessment? (Choose 2)",
    choices: [
      "The likelihood that an adversary can and will exploit the vulnerability",
      "The impacts that an exploit of the vulnerability will have on the organization",
      "The time involved in choosing replacement software to replace older systems",
      "The age of the hardware running the software that contains the vulnerability"
    ],
    answer: [0, 1],
    why: "Likelihood of exploitation and organizational impact guide risk prioritization. Technical severity, exposure, and asset importance also matter."
  },
  {
    id: 163,
    domain: "06 Vulnerability assessment and risk",
    title: "Question 163",
    type: "multi",
    chooseCount: 2,
    prompt: "What are two disadvantages of public vulnerability databases? (choose 2)",
    choices: [
      "Threat actors can access the databases to learn how to vary their threats to avoid detection.",
      "Publicly available database are incompatible with most security platform",
      "It can take a long time for reported vulnerabilities to be investigated and approved for addition to the databases",
      "It is costly for intelligence analysts to document and submit newly discovered vulnerabilities."
    ],
    answer: [0, 2],
    why: "Public vulnerability details can help adversaries plan attacks or adapt techniques, while investigation and publication delays can leave databases incomplete."
  },
  {
    id: 164,
    domain: "06 Vulnerability assessment and risk",
    title: "Question 164",
    type: "single",
    prompt: "Which command displays both the configured DNS server information and the IP address resolution for a URL?",
    choices: ["Ping", "Nslookup", "Traceroute", "Nmap"],
    answer: 1,
    why: "nslookup displays the DNS server used and DNS record results for a queried name. ping and traceroute perform different reachability and route diagnostics."
  },
  {
    id: 165,
    domain: "06 Vulnerability assessment and risk",
    title: "Question 165",
    type: "multi",
    chooseCount: 2,
    prompt: "Your manager asks you to review the output of some vulnerability scans and report anything that might require escalation. Which two findings should you report for further investigation as potential security vulnerabilities? (Choose 2.)",
    choices: [
      "Missing application patches",
      "SSH packets",
      "DNS packets with common domain names",
      "Open ports"
    ],
    answer: [0, 3],
    why: "Missing application patches expose systems to known, exploitable vulnerabilities (CVEs), and unexpected open ports expand the network attack surface."
  },
  {
    id: 166,
    domain: "07 Incident response and recovery",
    title: "Question 166",
    type: "single",
    prompt: "Which of the following is true regarding the incident response process?",
    choices: [
      "It is a reactive process that is only initiated after an incident has occurred.",
      "It is a proactive process that focuses on preventing incidents from occurring.",
      "It is an iterative process that involves continuous improvement based on lessons learned.",
      "It is a one-time process that is only performed when an organization first establishes its security program."
    ],
    answer: 2,
    why: "Incident response includes preparation, detection, response, recovery, and improvement. Lessons from incidents should improve controls and procedures, so it is a continuing activity."
  },
  {
    id: 167,
    domain: "07 Incident response and recovery",
    title: "Question 167",
    type: "single",
    prompt: "You need a software solution that performs the following tasks:\n• Compiles network data\n• Logs information from many sources\n• Provides orchestration in the form of case management\n• Automates incident response workflows\nWhat product should you use?",
    choices: ["Snort", "NextGen IPS", "SIEM", "SOAR"],
    answer: 3,
    why: "SOAR emphasizes orchestration, case management, and automated response playbooks. SIEM emphasizes collecting and correlating security events; the workflow-automation requirement makes SOAR the best fit."
  },
  {
    id: 168,
    domain: "07 Incident response and recovery",
    title: "Question 168",
    type: "matching",
    prompt: "Move each worm mitigation step from the list on the left to the correct description on the right.",
    leftHeader: "Worm mitigation step",
    rightHeader: "Description",
    options: [
      "Contain the spread of the worm into your network and within your network. Compartmentalize uninfected parts of your network.",
      "Start patching all systems and, if possible, scanning for vulnerable systems.",
      "Track down each infected machine in your network. Disconnect, remove, or block infected machines from the network.",
      "Clean and patch each infected system. Some worms may require complete core system reinstallations to clean the system."
    ],
    rows: [
      { prompt: "Step 1, Containment", answer: "Contain the spread of the worm into your network and within your network. Compartmentalize uninfected parts of your network." },
      { prompt: "Step 2, Inoculation", answer: "Start patching all systems and, if possible, scanning for vulnerable systems." },
      { prompt: "Step 3, Quarantine", answer: "Track down each infected machine in your network. Disconnect, remove, or block infected machines from the network." },
      { prompt: "Step 4, Treatment", answer: "Clean and patch each infected system. Some worms may require complete core system reinstallations to clean the system." }
    ],
    why: "Containment limits spread; inoculation patches uninfected targets; quarantine isolates infected systems; treatment removes infection and restores trusted operation."
  },
  {
    id: 169,
    domain: "07 Incident response and recovery",
    title: "Question 169",
    type: "multi",
    chooseCount: 2,
    prompt: "You are reviewing your company's disaster recovery plan. Which two daily data backup actions should the plan include? (Choose 2.)",
    choices: [
      "Back up the data by using RAID on a local external hard drive with a secondary power source.",
      "Back up the data to removable media and store it off-site.",
      "Back up the data by using cloud services.",
      "Back up each department's data to a separate local server."
    ],
    answer: [1, 2],
    why: "Off-site removable-media backups and appropriately secured cloud backups can retain recovery copies away from local disasters. RAID is redundancy, not a backup."
  },
  {
    id: 170,
    domain: "07 Incident response and recovery",
    title: "Question 170",
    type: "matching",
    prompt: "Move each NIST Incident Response Lifecycle phase from the list on the left to the correct description on the right.",
    leftHeader: "Lifecycle Phase",
    rightHeader: "Description",
    options: [
      "Mitigates the impact of the incident",
      "Evaluates incident indicators to determine whether they are legitimate attacks and alerts the organization of the incidents.",
      "Reports the cause and cost of the incident and the steps to prevent future incidents.",
      "Establishes an incident response capability to ensure that organizational assets are sufficiently secure."
    ],
    rows: [
      { prompt: "Containment, Eradication, and Recovery", answer: "Mitigates the impact of the incident" },
      { prompt: "Detection and Analysis", answer: "Evaluates incident indicators to determine whether they are legitimate attacks and alerts the organization of the incidents." },
      { prompt: "Post-incident Activity", answer: "Reports the cause and cost of the incident and the steps to prevent future incidents." },
      { prompt: "Preparation", answer: "Establishes an incident response capability to ensure that organizational assets are sufficiently secure." }
    ],
    why: "The four labels are the historical NIST SP 800-61 Rev. 2 lifecycle (Rev. 3, published in 2025, aligns incident response with CSF 2.0 and supersedes Rev. 2)."
  },
  {
    id: 171,
    domain: "07 Incident response and recovery",
    title: "Question 171",
    type: "single",
    prompt: "What is the main purpose of a disaster recovery plan as compared to a business continuity plan?",
    choices: [
      "Limiting operational downtime",
      "Allowing staff to continue to serve customers throughout a disaster",
      "Keeping the business open in some capacity during a disaster",
      "Restoring data access and an IT infrastructure as quickly as possible"
    ],
    answer: 3,
    why: "Disaster recovery focuses on restoring IT systems and data after disruption. Business continuity covers maintaining critical business operations more broadly."
  },
  {
    id: 172,
    domain: "07 Incident response and recovery",
    title: "Question 172",
    type: "tf_matrix",
    prompt: "For each statement, select True if it is a common motivation to commit cyber attacks or False if it is not.",
    columnHeader: "Statement",
    answerHeader: "Common motivation?",
    rows: [
      { statement: "A person becomes disgruntled at work.", answer: true },
      { statement: "A person wants to protect personal data.", answer: false },
      { statement: "A person wants to advance a social agenda.", answer: true }
    ],
    why: "Disgruntlement and ideological goals are recognized attacker motivations. Protecting one's own data through authorized defensive action is not itself a motive for an unauthorized attack."
  },
  {
    id: 173,
    domain: "07 Incident response and recovery",
    title: "Question 173",
    type: "matching",
    prompt: "Move each NIST Incident Response Lifecycle phase from the list on the left to the correct description on the right.",
    leftHeader: "Lifecycle Phase",
    rightHeader: "Description",
    options: [
      "Mitigate the impact of the incident.",
      "Report the cause and cost of the incident And the steps to prevent future incident",
      "Evaluates incident indicators to determine whether they are legitimate attacks and alerts the organization of the incidents.",
      "Establishes an incident response capability to Ensure that organizational assets are Sufficiently secure."
    ],
    rows: [
      { prompt: "Containment, Eradication and Recovery", answer: "Mitigate the impact of the incident." },
      { prompt: "Post-incident Activity", answer: "Report the cause and cost of the incident And the steps to prevent future incident" },
      { prompt: "Detection and Analysis", answer: "Evaluates incident indicators to determine whether they are legitimate attacks and alerts the organization of the incidents." },
      { prompt: "Preparation", answer: "Establishes an incident response capability to Ensure that organizational assets are Sufficiently secure." }
    ],
    why: "Preparation establishes readiness; detection and analysis identifies and validates incidents; containment, eradication, and recovery limits harm and restores service; post-incident work captures lessons."
  },
  {
    id: 174,
    domain: "07 Incident response and recovery",
    title: "Question 174",
    type: "single",
    prompt: "You are monitoring the syslog server and observe that the DNS server is sending messages with a Warning severity. What do these messages indicate about the operation of the DNS server?",
    choices: [
      "The DNS server is unusable due to a severe malfunction and is shutting down",
      "The server has a hardware error that does not require immediate attention",
      "A condition exists that will cause errors in the future if the issue is not fixed.",
      "An error condition is occurring that must be addressed immediately"
    ],
    answer: 2,
    why: "Syslog Warning has severity 4 and indicates a condition requiring attention before it becomes more serious. C is the closest supplied choice (Error is severity 3 and Emergency is severity 0)."
  },
  {
    id: 175,
    domain: "07 Incident response and recovery",
    title: "Question 175",
    type: "matching",
    prompt: "Move each worm mitigation step from the list on the left to the correct description on the right.",
    leftHeader: "Worm mitigation step",
    rightHeader: "Description",
    options: [
      "Clean and patch infected system",
      "Remove or block infected system From the network",
      "Patch uninfected systems to deprive The worm of more available targets",
      "Compartmentalize and segment the Network to limit the spread of the Worm to areas already infected"
    ],
    rows: [
      { prompt: "Treatment", answer: "Clean and patch infected system" },
      { prompt: "Quarantine", answer: "Remove or block infected system From the network" },
      { prompt: "Inoculation", answer: "Patch uninfected systems to deprive The worm of more available targets" },
      { prompt: "Containment", answer: "Compartmentalize and segment the Network to limit the spread of the Worm to areas already infected" }
    ],
    why: "Quarantine removes or blocks infected hosts; containment limits spread through segmentation; inoculation patches uninfected systems; treatment cleans and restores affected systems."
  },
  {
    id: 176,
    domain: "07 Incident response and recovery",
    title: "Question 176",
    type: "matching",
    prompt: "Move the appropriate control measures from the list on the left to the correct descriptions on the right.",
    leftHeader: "Control measure",
    rightHeader: "Description",
    options: [
      "Discover unwanted event",
      "Avert the occurrence of an event",
      "Restore a system after an event"
    ],
    rows: [
      { prompt: "Detective measures", answer: "Discover unwanted event" },
      { prompt: "Preventive measures", answer: "Avert the occurrence of an event" },
      { prompt: "Corrective measures", answer: "Restore a system after an event" }
    ],
    why: "Preventive controls aim to stop an event, detective controls identify it, and corrective controls restore or improve the affected system afterward."
  },
  {
    id: 177,
    domain: "07 Incident response and recovery",
    title: "Question 177",
    type: "multi",
    chooseCount: 2,
    prompt: "What are two natural disasters that would cause a company to implement a disaster recovery plan? (choose 2).",
    choices: [
      "Hazardous material spills",
      "Floods",
      "Nuclear contamination",
      "Volcanic eruptions"
    ],
    answer: [1, 3],
    why: "Floods and volcanic eruptions are natural hazards. Hazardous-material spills and nuclear contamination are normally treated as technological or human-caused hazards in this classification."
  },
  {
    id: 178,
    domain: "07 Incident response and recovery",
    title: "Question 178",
    type: "single",
    prompt: "You are a security analyst. You are reviewing output from the SIEM. You notice an alert concerning malicious files detected by the IDS. After reviewing the user, device and posture information you determine that it is valid. What should you do next?",
    choices: [
      "Escalate the situation immediately",
      "Log the alert and watch for a second occurrence",
      "Prepare notes to present at the weekly cybersecurity team meeting",
      "Update the documentation to include the new alert information"
    ],
    answer: 0,
    why: "After validating a credible malicious-file alert, follow the response plan and promptly escalate to the authorized incident-response team. Delaying until a weekly meeting or waiting for another occurrence can allow further compromise."
  },
  {
    id: 179,
    domain: "07 Incident response and recovery",
    title: "Question 179",
    type: "single",
    prompt: "Review the following log. Which description of events explains the unusual anomalies and their potential consequences?",
    terminal: "2025-08-29 09:15:02 [INFO] Server startup initiated. OS: Ubuntu 22.04 LTS, Kernel: 5.15.0-78\n2025-08-29 09:15:05 [INFO] Database connection established to db-prod-01 (192.168.10.15:5432)\n2025-08-29 09:15:06 [WARN] High memory usage detected: 78% used\n2025-08-29 09:15:08 [INFO] Web service listening on port 8080\n2025-08-29 09:16:12 [ERROR] Failed login attempt for user 'admin' from IP 203.0.113.45\n2025-08-29 09:16:14 [ERROR] Failed login attempt for user 'admin' from IP 203.0.113.45\n2025-08-29 09:16:16 [ERROR] Failed login attempt for user 'admin' from IP 203.0.113.45\n2025-08-29 09:16:20 [CRITICAL] Multiple failed login attempts detected - possible brute force attack\n2025-08-29 09:16:25 [INFO] Security rule triggered: Blocking IP 203.0.113.45\n2025-08-29 09:17:02 [WARN] Disk space usage at 92% on /var\n2025-08-29 09:18:45 [ERROR] Database query timeout on db-prod-01 - query exceeded 30s\n2025-08-29 09:18:47 [INFO] Automatic database failover to db-backup-01 (192.168.10.16:5432)\n2025-08-29 09:19:10 [INFO] System health check: CPU 45%, Memory 82%, Disk 92%",
    choices: [
      "The system could not start because of low memory, then blocked an IP address for unrelated reasons, and finally shut down due to disk failure.",
      "The system experienced normal startup, then a scheduled security scan blocked an IP, and later a planned database migration caused a failover.",
      "The system experienced and blocked a brute force login attempt, then encountered a high disk usage and a database slowdown which ultimately triggered a failover event.",
      "The database server crashed first, resulting in login failures and high disk usage, which led to a brute force detection and IP block."
    ],
    answer: 2,
    why: "The log sequence shows repeated failed admin login attempts from 203.0.113.45 that triggered a brute force block at 09:16:25, followed by a high disk usage warning (92% on /var) at 09:17:02, a database query timeout on db-prod-01 at 09:18:45, and an automatic failover to db-backup-01 at 09:18:47."
  }
];
