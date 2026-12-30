// tools/build_site.py が data/ から自動生成しています。直接編集しないでください。
window.CYBER_DATA = {
 "updated": "2026-12-30",
 "lessons": {
  "beginner": {
   "level": "beginner",
   "level_name": "Beginner",
   "description": "Security basics you need in everyday life and when using a PC or smartphone",
   "lessons": [
    {
     "id": "B01",
     "category": "Core concepts",
     "title": "The three elements of information security (CIA)",
     "summary": "Information security is built on protecting three things: confidentiality, integrity and availability.",
     "content": [
      "Confidentiality: keeping information visible only to people who are allowed to see it. Example: protecting a file with a password.",
      "Integrity: keeping information correct and free from unauthorized changes. Example: a mechanism that detects tampering with data.",
      "Availability: keeping information and systems usable whenever they are needed. Example: running two servers so that the service does not stop.",
      "The initials of these three give the name \"CIA\". Security measures are easier to understand when you think about which element each one protects."
     ],
     "key_points": [
      "Confidentiality = do not let it be seen",
      "Integrity = do not let it be changed",
      "Availability = do not let it stop"
     ],
     "keywords": [
      "CIA",
      "confidentiality",
      "integrity",
      "availability"
     ]
    },
    {
     "id": "B02",
     "category": "Authentication",
     "title": "Passwords and multi-factor authentication",
     "summary": "Strong passwords and multi-factor authentication prevent impersonation.",
     "content": [
      "A strong password is long, hard to guess, and never reused. A long phrase made of several words also works well.",
      "If you reuse one password on several services, a leak from one of them lets attackers log in to the others too (a credential stuffing attack).",
      "A password manager lets you keep a different strong password for every service safely.",
      "Multi-factor authentication (MFA) combines two or more of: something you know (a password), something you have (a smartphone or security key), and something you are (a fingerprint or face).",
      "Even if your password leaks, an attacker is much less likely to log in without the other factor."
     ],
     "key_points": [
      "Make passwords long and never reuse them",
      "The three factors: knowledge, possession, biometrics",
      "MFA greatly reduces unauthorized logins"
     ],
     "keywords": [
      "password",
      "multi-factor authentication",
      "MFA",
      "credential stuffing",
      "password manager"
     ]
    },
    {
     "id": "B03",
     "category": "Threats",
     "title": "Types of malware",
     "summary": "Malicious software is collectively called \"malware\".",
     "content": [
      "Virus: a program that attaches itself to other files and spreads by infecting them.",
      "Worm: a program that runs on its own and spreads copies of itself over a network.",
      "Trojan horse: a program that pretends to be useful software and performs malicious actions behind the scenes.",
      "Ransomware: a program that encrypts files so they cannot be used and demands a ransom to restore them.",
      "Spyware: a program that steals information without the user noticing.",
      "The basic defenses are keeping the OS and software updated, using security software, and not opening suspicious files."
     ],
     "key_points": [
      "A worm spreads by itself",
      "Ransomware encrypts files and demands a ransom",
      "Update, use security software, do not open suspicious files"
     ],
     "keywords": [
      "malware",
      "virus",
      "worm",
      "Trojan horse",
      "ransomware",
      "spyware"
     ]
    },
    {
     "id": "B04",
     "category": "Threats",
     "title": "Phishing",
     "summary": "A scam that uses emails and websites that look real to steal IDs, passwords and card details.",
     "content": [
      "Emails and SMS messages pretending to be from banks, shopping sites or delivery companies lead you to a fake website.",
      "Urgent wording such as \"Your account will be suspended\" or \"Please confirm immediately\" is typical.",
      "Phishing by SMS is called \"smishing\".",
      "Defense: do not log in directly from a link in an email or SMS. Use the official app or a bookmark instead, and check the sender and the URL carefully.",
      "If you have already entered your details, change your password and contact the organizations concerned right away."
     ],
     "key_points": [
      "Be wary of messages that rush you",
      "Use the official app or a bookmark, not the link",
      "The SMS version is called smishing"
     ],
     "keywords": [
      "phishing",
      "smishing",
      "fake website",
      "spoofed email"
     ]
    },
    {
     "id": "B05",
     "category": "Defenses",
     "title": "Software updates and vulnerabilities",
     "summary": "Vulnerabilities (security weaknesses) are fixed by updates.",
     "content": [
      "A vulnerability is a security weakness caused by a design mistake or a bug in software.",
      "Attackers exploit vulnerabilities to infect devices with malware or gain unauthorized access.",
      "Vendors distribute update programs (patches) that fix vulnerabilities.",
      "An attack that targets a vulnerability before a fix is released is called a \"zero-day attack\".",
      "Turn on automatic updates for your OS, browser and apps, and do not use software whose support has ended."
     ],
     "key_points": [
      "Vulnerability = a security weakness",
      "Patches fix them",
      "A zero-day attack strikes before the fix",
      "Do not use unsupported software"
     ],
     "keywords": [
      "vulnerability",
      "patch",
      "update",
      "zero-day attack",
      "end of support"
     ]
    },
    {
     "id": "B06",
     "category": "Defenses",
     "title": "Backups",
     "summary": "Make copies regularly so that you can recover even if you lose your data.",
     "content": [
      "Take backups in case data is lost through hardware failure, mistakes or ransomware.",
      "The \"3-2-1 rule\": keep 3 copies of your data, store them on 2 different kinds of media, and keep 1 copy in another place (offline or in the cloud).",
      "A backup that is always connected to your PC can be encrypted by ransomware together with the original.",
      "Do not just take backups. Check that you can actually restore from them."
     ],
     "key_points": [
      "The 3-2-1 rule",
      "Offline backups are effective against ransomware",
      "Test restoring as well"
     ],
     "keywords": [
      "backup",
      "3-2-1 rule",
      "restore",
      "offline"
     ]
    },
    {
     "id": "B07",
     "category": "Communication",
     "title": "Public Wi-Fi and encrypted connections (HTTPS)",
     "summary": "Check that your connection is encrypted, and avoid important operations on public Wi-Fi.",
     "content": [
      "HTTPS encrypts the communication between your browser and a website. The URL begins with \"https://\".",
      "HTTPS protects the content of the communication, but it does not guarantee that the site itself is safe or genuine. Fake sites can use HTTPS too.",
      "On public Wi-Fi that has no password, or a password everyone knows, others may be able to eavesdrop on your traffic.",
      "Attackers sometimes set up fake access points with names that look just like the real one.",
      "On public Wi-Fi, avoid important operations such as online banking, use a VPN, or use your phone's tethering instead."
     ],
     "key_points": [
      "HTTPS = encrypted communication",
      "A fake site can still use HTTPS",
      "On public Wi-Fi, avoid important operations or use a VPN"
     ],
     "keywords": [
      "HTTPS",
      "encryption",
      "public Wi-Fi",
      "VPN",
      "rogue access point"
     ]
    },
    {
     "id": "B08",
     "category": "Ethics and personal information",
     "title": "Social media and personal information",
     "summary": "Information you post on social media can be misused, and may become impossible to delete.",
     "content": [
      "The background of a photo or its location data can reveal where you live and your daily patterns.",
      "Your birthday or your pet's name can be a hint for guessing passwords and answers to security questions.",
      "Once information is on the internet, it can be copied and may never be fully deleted (a \"digital tattoo\").",
      "Check who can see your posts, and be careful with messages and links from people you do not know."
     ],
     "key_points": [
      "Photos and location data can identify you",
      "Posts can be hints for guessing passwords",
      "Check your privacy settings"
     ],
     "keywords": [
      "social media",
      "personal information",
      "location data",
      "digital tattoo",
      "privacy settings"
     ]
    },
    {
     "id": "B09",
     "category": "Defenses",
     "title": "Using smartphones and apps safely",
     "summary": "A smartphone is a \"small computer\" full of important information. Protect it with the basic settings.",
     "content": [
      "Get apps from the official stores (App Store, Google Play). Apps installed from an SMS link or a site of unknown origin may be malicious.",
      "Check the permissions an app asks for when you install or first open it. Do not grant permissions the app does not need, such as a flashlight app asking for access to your contacts or SMS.",
      "Set a screen lock (a PIN that is hard to guess, or fingerprint or face recognition), and keep the OS and apps up to date.",
      "Turn on the \"find my device\" feature (remote lock and remote wipe) in case the phone is lost or stolen.",
      "Delete apps you no longer use. Before you sell or give away a phone, sign out of your accounts and reset it to erase the data."
     ],
     "key_points": [
      "Get apps from the official stores",
      "Do not grant unnecessary permissions",
      "Set a screen lock and \"find my device\"",
      "Reset the phone before parting with it"
     ],
     "keywords": [
      "official store",
      "permissions",
      "screen lock",
      "remote wipe",
      "factory reset",
      "malicious app"
     ]
    },
    {
     "id": "B10",
     "category": "Threats",
     "title": "Fake warnings (tech support scams) and online fraud",
     "summary": "Scams that use fake \"Your device is infected\" warnings or fake shopping sites to take your money or information.",
     "content": [
      "Tech support scam: while you browse a website, a fake screen appears with an alarm sound, saying something like \"Your device is infected with a virus. Call this number now.\" If you call, you are made to install remote-control software or to buy electronic money (gift cards) as a support fee.",
      "The fake warning is just a web page, and in almost every case your device is not actually infected. Do not call the number shown. Close the browser. If it is full screen and will not close, hold down the Esc key to leave full screen, end the browser from Task Manager, or restart the PC.",
      "Genuine support never asks for a gift card number as payment. If you are told to give the number, it is a scam.",
      "Fake shopping sites tend to have extreme discounts, unnatural wording, bank transfer as the only payment method, and a bank account in an individual's name.",
      "If you are in trouble, in Japan you can consult the Consumer Hotline (188) or IPA's Information Security Safety Consultation Service. Be careful with businesses that claim they can \"get your money back\": they are often a second scam."
     ],
     "key_points": [
      "Do not call the number on a fake warning",
      "Closing the browser usually solves it",
      "Asking for gift cards as payment is a scam",
      "In Japan, consult 188 or IPA if in trouble"
     ],
     "keywords": [
      "tech support scam",
      "fake warning",
      "remote control",
      "fake shopping site",
      "gift card scam",
      "Consumer Hotline"
     ],
     "reference_url": "https://www.ipa.go.jp/security/anshin/about.html"
    },
    {
     "id": "B11",
     "category": "Basic knowledge",
     "title": "How the internet works and how to read a URL",
     "summary": "Knowing how to read a URL helps you spot fake websites.",
     "content": [
      "Every device connected to the internet is assigned an \"IP address\" (for example 203.0.113.10), which works like a postal address.",
      "To make them easier to remember, IP addresses are given names called \"domain names\" (for example example.co.jp). The system that looks up the IP address for a domain name is called \"DNS\".",
      "The URL \"https://www.example.co.jp/login\" is made of \"https\" (the scheme, or how to communicate), \"www.example.co.jp\" (the host name or domain name) and \"/login\" (the path, or where the page is).",
      "You tell which organization owns a site from the end of the domain name. The real domain of \"www.example.co.jp.login-check.com\" is \"login-check.com\", which has nothing to do with example.",
      "Watch out for fake domains that use look-alike characters, such as \"rn\" for \"m\", \"0\" (zero) for \"o\", or \"1\" for \"l\". It is safer to use a bookmark or the official app than a link in an email."
     ],
     "key_points": [
      "IP address = the address, domain name = the name",
      "DNS converts names into IP addresses",
      "Read the domain from the end",
      "Watch out for look-alike fake domains"
     ],
     "keywords": [
      "IP address",
      "domain name",
      "DNS",
      "URL",
      "fake domain"
     ]
    },
    {
     "id": "B12",
     "category": "Defenses",
     "title": "Email and attachments",
     "summary": "Email is a common entry point for malware and data leaks, so take care both when receiving and when sending.",
     "content": [
      "The sender's display name can be set to anything, so do not judge an email to be genuine from the display name alone.",
      "Do not open attachments you were not expecting. Files with a disguised extension such as \"invoice.pdf.exe\" and Office documents with macros (automated actions) are especially dangerous. Do not casually click \"Enable Content\" or \"Enable Macros\".",
      "In Windows, turning on the setting that shows file name extensions makes disguises easier to notice.",
      "When sending one email to several people outside your organization, use BCC so that they cannot see each other's addresses. Putting them in To or CC leaks everyone's email address.",
      "Check the recipients and the attachments before you send, to avoid sending to the wrong person."
     ],
     "key_points": [
      "Display names can be faked",
      "Watch for double extensions and macros",
      "Show file name extensions",
      "Use BCC for mass mailings"
     ],
     "keywords": [
      "attachment",
      "file extension",
      "double extension",
      "macro",
      "BCC",
      "misdirected email"
     ]
    },
    {
     "id": "B13",
     "category": "Defenses",
     "title": "Using generative AI services safely",
     "summary": "Generative AI that writes text or creates images is useful, but you need to be careful about what you enter and how far you trust its answers.",
     "content": [
      "Depending on the service's settings, what you enter into a generative AI may be stored or used to train the AI. Do not enter personal information or company secrets.",
      "AI answers can contain plausible-sounding mistakes (hallucinations). Check important matters against another source, such as an official site.",
      "Misuse of generative AI has made it easier to produce phishing emails in natural language and fake audio and video that look and sound real (deepfakes). You can no longer spot a fake just by whether the wording is unnatural.",
      "Even if a call asking for money sounds like a family member or your boss, hang up and call back on a number you already know to check.",
      "When using it for work or school, follow the rules that have been set (which services you may use and what information you may enter)."
     ],
     "key_points": [
      "Do not enter personal information or secrets",
      "Check answers against another source",
      "Voices and videos can be faked too",
      "For a sudden request for money, call back to check"
     ],
     "keywords": [
      "generative AI",
      "hallucination",
      "deepfake",
      "personal information",
      "training data"
     ]
    },
    {
     "id": "B14",
     "category": "Authentication",
     "title": "Passkeys and phishing-resistant authentication",
     "summary": "Verification codes can also be stolen on fake sites. Passkeys are a newer way to sign in that does not work on fake sites.",
     "content": [
      "Verification codes sent by SMS or email can be defeated by a method in which a fake site gets you to enter the code and uses it on the real site right away (real-time phishing).",
      "A passkey lets you sign in, instead of with a password, with a private key stored on your device and by unlocking the screen with a fingerprint, your face or a PIN.",
      "A passkey is tied to the domain of the site where it was registered, so it cannot be used on a fake site that merely looks the same. This is why it resists phishing.",
      "The private key is never sent off the device, and only the public key is stored by the site. Even if the site leaks data, no secret that can be used to sign in is leaked.",
      "In case your device is lost or breaks, prepare a way to recover, such as making passkeys available on more than one device and keeping recovery codes somewhere safe."
     ],
     "key_points": [
      "A verification code entered on a fake site is stolen too",
      "Passkeys do not work on fake sites",
      "The private key never leaves the device",
      "Prepare a way to recover"
     ],
     "keywords": [
      "passkey",
      "FIDO2",
      "real-time phishing",
      "authenticator app",
      "recovery codes"
     ]
    }
   ]
  },
  "intermediate": {
   "level": "intermediate",
   "level_name": "Intermediate",
   "description": "How networks, cryptography and the web work, and the typical defenses used in organizations (roughly the level of Japan's Information Security Management and Fundamental Information Technology Engineer examinations)",
   "lessons": [
    {
     "id": "I01",
     "category": "Networking",
     "title": "TCP/IP and port numbers",
     "summary": "Knowing how communication works and what port numbers are makes attacks and defenses easier to understand.",
     "content": [
      "Communication on the internet uses a combination of agreed rules (protocols) called TCP/IP.",
      "An IP address identifies which computer, and a port number identifies which service on that computer.",
      "Common port numbers: HTTP = 80, HTTPS = 443, SSH = 22, DNS = 53, SMTP = 25, RDP (Remote Desktop) = 3389.",
      "TCP delivers data reliably (it sets up a connection with a three-way handshake). UDP skips the checks and sends quickly.",
      "A port left open unnecessarily becomes an entry point for attacks, so the basic rule is to stop and close services you do not use."
     ],
     "key_points": [
      "IP = which device, port = which service",
      "443 = HTTPS, 22 = SSH, 53 = DNS, 3389 = RDP",
      "Close ports you do not need"
     ],
     "keywords": [
      "TCP/IP",
      "port number",
      "TCP",
      "UDP",
      "three-way handshake"
     ]
    },
    {
     "id": "I02",
     "category": "Networking",
     "title": "Firewalls, IDS, IPS and WAF",
     "summary": "Understand the different roles of the main devices and mechanisms that protect a network.",
     "content": [
      "Firewall: allows or denies traffic based on rules such as IP addresses and port numbers.",
      "IDS (intrusion detection system): detects malicious traffic and alerts the administrator. It does not block.",
      "IPS (intrusion prevention system): detects malicious traffic and blocks it automatically.",
      "WAF (web application firewall): inspects the content of traffic to a web application and blocks attacks such as SQL injection and XSS.",
      "DMZ (demilitarized zone): an intermediate area between the internal network and the internet where public-facing servers are placed. It limits damage to the internal network even if a public server is compromised."
     ],
     "key_points": [
      "IDS only detects, IPS detects and blocks",
      "A WAF specializes in web application attacks",
      "Put public servers in the DMZ"
     ],
     "keywords": [
      "firewall",
      "IDS",
      "IPS",
      "WAF",
      "DMZ"
     ]
    },
    {
     "id": "I03",
     "category": "Cryptography",
     "title": "Symmetric-key and public-key cryptography",
     "summary": "Encryption schemes either use the same key on both sides or use a pair of keys.",
     "content": [
      "Symmetric-key cryptography: the same key is used to encrypt and decrypt. It is fast, but there is the \"key distribution problem\" of getting the key to the other party safely. Example: AES.",
      "Public-key cryptography: uses a pair of keys, a public key and a private key. Data encrypted with a public key can only be decrypted with the matching private key. Examples: RSA, elliptic-curve cryptography.",
      "Because public-key cryptography is slow, real communication (such as TLS) uses \"hybrid encryption\": the symmetric key is shared safely using public-key techniques, and the data itself is encrypted with symmetric-key cryptography.",
      "Number of keys needed: when n people communicate with each other, symmetric-key cryptography needs n(n-1)/2 keys, and public-key cryptography needs 2n keys (one pair each)."
     ],
     "key_points": [
      "Symmetric = fast, but key distribution is the issue (AES)",
      "Public-key = easy key distribution, but slow (RSA)",
      "TLS uses hybrid encryption",
      "Number of keys: symmetric n(n-1)/2, public-key 2n"
     ],
     "keywords": [
      "symmetric-key cryptography",
      "public-key cryptography",
      "AES",
      "RSA",
      "key distribution problem",
      "hybrid encryption"
     ]
    },
    {
     "id": "I04",
     "category": "Cryptography",
     "title": "Hash functions",
     "summary": "A hash function produces a fixed-length value, like a fingerprint, from data.",
     "content": [
      "A hash function produces a fixed-length value (a hash value) from data of any length. Example: SHA-256.",
      "Properties: changing even one character of the original data changes the hash value greatly. The original data cannot be recovered from the hash value (it is one-way).",
      "Uses: detecting tampering with files (checking integrity), storing passwords, and digital signatures.",
      "Passwords are not stored as they are. A salt (a random value) is added and the result is hashed. It is also recommended to use deliberately slow schemes such as bcrypt or Argon2.",
      "MD5 and SHA-1 have known security problems, so they are not used for security purposes."
     ],
     "key_points": [
      "One-way: cannot be reversed",
      "Can be used to detect tampering",
      "Hash passwords with a salt",
      "MD5 and SHA-1 are deprecated"
     ],
     "keywords": [
      "hash function",
      "SHA-256",
      "salt",
      "bcrypt",
      "one-way",
      "tamper detection"
     ]
    },
    {
     "id": "I05",
     "category": "Cryptography",
     "title": "Digital signatures and digital certificates (PKI)",
     "summary": "A digital signature lets you check who created something and whether it has been tampered with.",
     "content": [
      "Digital signature: the sender signs with their own private key, and the recipient verifies with the sender's public key (the keys are used the opposite way round from encryption).",
      "This confirms who the sender is (authenticity), that the data has not been altered (integrity), and that the sender cannot deny having sent it (non-repudiation).",
      "Digital certificate: a certificate authority (CA) vouches that \"this public key really belongs to this person (or site)\".",
      "PKI (public key infrastructure): the whole system of certificate authorities, certificates, revocation information and so on that supports trust in public keys.",
      "A browser verifies a website's certificate and shows a warning if there is a problem."
     ],
     "key_points": [
      "Sign with the private key, verify with the public key",
      "Authenticity, integrity, non-repudiation",
      "A certificate authority (CA) vouches for the owner of a public key"
     ],
     "keywords": [
      "digital signature",
      "digital certificate",
      "certificate authority",
      "CA",
      "PKI",
      "non-repudiation"
     ]
    },
    {
     "id": "I06",
     "category": "Web security",
     "title": "Common web application vulnerabilities",
     "summary": "How the vulnerabilities often found in web applications work, and what developers should do about them.",
     "content": [
      "SQL injection: entering specially crafted text into an input field to manipulate the commands (SQL) sent to the database. Defense: use placeholders (parameterized queries).",
      "Cross-site scripting (XSS): embedding a malicious script in a web page so that it runs in the visitor's browser. Defense: escape output.",
      "Cross-site request forgery (CSRF): making a logged-in user perform an action they did not intend (such as a money transfer or a settings change). Defense: one-time tokens and cookies with the SameSite attribute.",
      "Directory traversal: including \"../\" and similar in a file name to read files that are not meant to be public. Defense: do not accept file names directly, and validate paths.",
      "The common principle is \"never trust user input\"."
     ],
     "key_points": [
      "SQL injection → placeholders",
      "XSS → escape on output",
      "CSRF → tokens and SameSite",
      "Never trust input"
     ],
     "keywords": [
      "SQL injection",
      "XSS",
      "CSRF",
      "directory traversal",
      "placeholder",
      "escaping"
     ]
    },
    {
     "id": "I07",
     "category": "Threats",
     "title": "Social engineering and targeted attacks",
     "summary": "Attack methods that exploit gaps in human psychology instead of technology.",
     "content": [
      "Social engineering: getting information out of people by exploiting carelessness or trust. Examples: a phone call from someone posing as an insider, looking over someone's shoulder (shoulder surfing), and searching through trash for documents (dumpster diving).",
      "Targeted attack: aiming at a specific organization and sending malware in emails that look related to its work.",
      "Business email compromise (BEC): impersonating a business partner or an executive to have money sent to a fake account.",
      "Watering hole attack: tampering with a website the targets visit often, so that visitors become infected.",
      "Defenses: education and training, confirming identity by a means other than the phone call or email itself (for example when a payee account changes), and a system for reporting suspicious emails."
     ],
     "key_points": [
      "Attacks that exploit human psychology",
      "With BEC, watch for changes of payee account",
      "Confirming through another channel is effective"
     ],
     "keywords": [
      "social engineering",
      "targeted attack",
      "business email compromise",
      "BEC",
      "watering hole attack",
      "shoulder surfing"
     ]
    },
    {
     "id": "I08",
     "category": "Threats",
     "title": "DoS and DDoS attacks",
     "summary": "Attacks that stop a service with huge amounts of traffic and damage availability.",
     "content": [
      "DoS attack: making a service unusable, for example by sending a server a huge number of requests.",
      "DDoS attack: a distributed DoS attack launched all at once from many devices (a botnet of hijacked PCs and IoT devices).",
      "Of the three CIA elements, these attacks damage availability.",
      "Defenses: using a CDN or a DDoS protection service, limiting the volume of traffic (rate limiting), and changing the default passwords of IoT devices so that your own devices are not turned into bots."
     ],
     "key_points": [
      "Attacks on availability",
      "DDoS uses botnets",
      "Changing default passwords on IoT devices is also a defense"
     ],
     "keywords": [
      "DoS attack",
      "DDoS attack",
      "botnet",
      "availability",
      "rate limiting"
     ]
    },
    {
     "id": "I09",
     "category": "Management and operations",
     "title": "Access control and the principle of least privilege",
     "summary": "The basic rule is to give only the necessary privileges to the people who need them.",
     "content": [
      "Authentication: confirming that a user is who they claim to be.",
      "Authorization: deciding what an authenticated user is allowed to do.",
      "Principle of least privilege: give only the minimum privileges needed for the job. This includes not doing everyday work with administrator privileges.",
      "Separation of duties: do not concentrate authority in one person. For example, have different people make a request and approve it, to prevent fraud and mistakes.",
      "Delete or disable the accounts of people who have moved or left promptly, and review privileges regularly."
     ],
     "key_points": [
      "Authentication = who you are, authorization = what you may do",
      "The principle of least privilege",
      "Remove leavers' accounts and review privileges"
     ],
     "keywords": [
      "access control",
      "authentication",
      "authorization",
      "principle of least privilege",
      "separation of duties"
     ]
    },
    {
     "id": "I10",
     "category": "Management and operations",
     "title": "Risk management and the ISMS",
     "summary": "An organization assesses its risks, chooses how to treat them, and manages them.",
     "content": [
      "Risk arises from the combination of \"assets\", \"threats\" and \"vulnerabilities\".",
      "The four ways to treat a risk: risk reduction (apply controls to reduce it), risk avoidance (stop the activity that causes it), risk transfer (move it to another party through insurance or outsourcing), and risk retention (accept it).",
      "ISMS (information security management system): the system by which an organization manages information security continuously. The international standard is ISO/IEC 27001.",
      "The PDCA cycle (Plan, Do, Check, Act) is repeated to keep improving.",
      "An information security policy is usually made up of three layers: the basic policy, the standards, and the procedures."
     ],
     "key_points": [
      "Risk = assets × threats × vulnerabilities",
      "Reduce, avoid, transfer, retain",
      "ISMS (ISO/IEC 27001) and PDCA"
     ],
     "keywords": [
      "risk management",
      "risk reduction",
      "risk avoidance",
      "risk transfer",
      "risk retention",
      "ISMS",
      "ISO/IEC 27001",
      "PDCA"
     ]
    },
    {
     "id": "I11",
     "category": "Management and operations",
     "title": "Log management and monitoring",
     "summary": "Logs are essential for finding problems early and for investigating the cause after an incident.",
     "content": [
      "A log is a record of what a system did and what was done to it (login history, access records, errors and so on).",
      "Collecting and monitoring logs lets you find unauthorized login attempts and abnormal traffic quickly.",
      "If the clocks on different devices disagree, their logs cannot be compared in an investigation, so the time is synchronized with NTP.",
      "To stop the logs themselves being altered or deleted, forward them to a separate server for storage and restrict access.",
      "A large number of failed logins in a short time may indicate a brute-force attack or a credential stuffing attack."
     ],
     "key_points": [
      "Logs enable early detection and investigation",
      "Synchronize time with NTP",
      "Store logs on a separate server",
      "Many failed logins are a sign of attack"
     ],
     "keywords": [
      "log",
      "monitoring",
      "NTP",
      "brute-force attack",
      "time synchronization"
     ]
    },
    {
     "id": "I12",
     "category": "Laws and guidelines",
     "title": "Security-related laws (Japan)",
     "summary": "The main laws in Japan that relate to security.",
     "content": [
      "Act on Prohibition of Unauthorized Computer Access: prohibits logging in with someone else's ID and password without permission, and acts that assist this (such as obtaining or providing IDs improperly).",
      "Act on the Protection of Personal Information: requires businesses that handle personal information to take security control measures and to report leaks, among other things.",
      "\"Crimes related to electromagnetic records of unauthorized commands\" in the Penal Code (the so-called virus creation offense): prohibits creating, providing or storing malware without a legitimate reason.",
      "Basic Act on Cybersecurity: sets out the foundations of the national cybersecurity policy.",
      "When you try out attack techniques for learning, do so only in your own environment or in an authorized practice environment (such as a CTF)."
     ],
     "key_points": [
      "Logging in with someone else's ID without permission breaks the unauthorized access law",
      "Creating or storing malware is also a crime",
      "Practice attacks only in authorized environments"
     ],
     "keywords": [
      "Act on Prohibition of Unauthorized Computer Access",
      "Act on the Protection of Personal Information",
      "virus creation offense",
      "Basic Act on Cybersecurity",
      "CTF"
     ]
    },
    {
     "id": "I13",
     "category": "Networking",
     "title": "Email sender authentication (SPF, DKIM and DMARC)",
     "summary": "Mechanisms that let the receiving side check whether an email was sent from a legitimate server for the sender's domain.",
     "content": [
      "The sender (From) of an email is easy to forge. Sender authentication lets the receiving side check whether an email was sent from a legitimate server for that domain.",
      "SPF: the domain's DNS lists the IP addresses of the servers allowed to send mail for the domain, and the receiver compares the sending IP address with that list.",
      "DKIM: the sending server adds a digital signature to the email, and the receiver verifies it with a public key published in DNS. This also confirms that the email was not altered on the way.",
      "DMARC: checks that the domain authenticated by SPF or DKIM matches the domain in the From address. The domain owner can declare how failing mail should be handled (none, quarantine or reject) and can receive reports on the results.",
      "What sender authentication prevents is spoofing that uses your exact domain. It does not stop mail from a different domain with a similar name, or from a legitimate account that has been taken over."
     ],
     "key_points": [
      "SPF = checking the sending IP address",
      "DKIM = verifying a digital signature",
      "DMARC = alignment with From, and a declared policy for failures",
      "It does not stop a different domain with a similar name"
     ],
     "keywords": [
      "SPF",
      "DKIM",
      "DMARC",
      "spoofed email",
      "DNS"
     ]
    },
    {
     "id": "I14",
     "category": "Networking",
     "title": "Wireless LAN security (WPA2 and WPA3)",
     "summary": "Anyone can intercept radio signals, so the choice of encryption and authentication method matters for a wireless LAN.",
     "content": [
      "Anyone within range can intercept a wireless LAN, so encryption and authentication are essential. The old WEP method can be cracked in a short time and must not be used.",
      "With WPA2-Personal (a pre-shared key), if the exchange at connection time (the four-way handshake) is captured, the password can be brute-forced offline. A long, hard-to-guess password is needed.",
      "WPA3-Personal uses a method called SAE, which makes offline brute-forcing from captured data difficult.",
      "For organizations, the enterprise method that authenticates each user (IEEE 802.1X, using an authentication server) is a better fit. When someone leaves, there is no shared password to change.",
      "Separate the guest network from the internal one, turn off weak features such as the WPS PIN method, and keep the router's firmware up to date."
     ],
     "key_points": [
      "Do not use WEP",
      "Use a long password with WPA2-Personal",
      "WPA3 (SAE) resists offline brute-forcing",
      "Use 802.1X in organizations and separate the guest network"
     ],
     "keywords": [
      "WPA2",
      "WPA3",
      "SAE",
      "IEEE 802.1X",
      "WEP",
      "WPS"
     ]
    }
   ]
  },
  "advanced": {
   "level": "advanced",
   "level_name": "Advanced",
   "description": "Practical and professional-level topics such as defensive design for organizations, incident response and secure development (roughly the level of Japan's Registered Information Security Specialist examination)",
   "lessons": [
    {
     "id": "A01",
     "category": "Web security",
     "title": "OWASP Top 10",
     "summary": "A list of the most serious security risks for web applications, referred to around the world.",
     "content": [
      "It is a ranking of the typical risks for web applications, published by OWASP (the Open Worldwide Application Security Project).",
      "Main items in the 2021 edition: broken access control, cryptographic failures, injection, insecure design, security misconfiguration, vulnerable and outdated components, identification and authentication failures, software and data integrity failures, security logging and monitoring failures, and server-side request forgery (SSRF).",
      "In the 2021 edition, \"broken access control\" came first. A typical example is being able to see someone else's data just by changing an ID in the URL.",
      "\"Insecure design\" refers to a lack of consideration at the design stage, not a mistake in implementation. It is addressed with techniques such as threat modeling.",
      "The 2025 edition has also been published. \"Broken access control\" is still first, \"security misconfiguration\" is second, \"software supply chain failures\" is third, and SSRF has been merged into \"broken access control\". The list is revised regularly, so check the latest edition on the official site."
     ],
     "key_points": [
      "The standard list of web application risks",
      "Broken access control was first in the 2021 edition",
      "Addressing security from the design stage matters",
      "Check the latest edition"
     ],
     "keywords": [
      "OWASP Top 10",
      "broken access control",
      "injection",
      "SSRF",
      "insecure design"
     ],
     "reference_url": "https://owasp.org/www-project-top-ten/"
    },
    {
     "id": "A02",
     "category": "Design",
     "title": "Threat modeling (STRIDE)",
     "summary": "A method for identifying the threats a system may face while it is still being designed.",
     "content": [
      "Threat modeling is the work of sorting out \"What are we building?\", \"What can go wrong?\", \"What are we going to do about it?\" and \"Did we do a good enough job?\".",
      "You draw the system's structure, the flow of data and the trust boundaries in a data flow diagram (DFD), and then apply threats to it.",
      "STRIDE is a way of classifying threats into six types.",
      "S (Spoofing) → countered by authentication, T (Tampering) → integrity, R (Repudiation) → non-repudiation and logs, I (Information disclosure) → confidentiality, D (Denial of service) → availability, E (Elevation of privilege) → authorization.",
      "Addressing problems at the design stage costs far less than fixing them after release (\"shift left\")."
     ],
     "key_points": [
      "Organize with a DFD and trust boundaries",
      "STRIDE = six categories of threat",
      "Addressing security at design time = shift left"
     ],
     "keywords": [
      "threat modeling",
      "STRIDE",
      "data flow diagram",
      "trust boundary",
      "shift left",
      "elevation of privilege"
     ]
    },
    {
     "id": "A03",
     "category": "Incident response",
     "title": "Incident response and the CSIRT",
     "summary": "The procedure for keeping damage to a minimum when a security incident happens.",
     "content": [
      "The typical flow set out in NIST SP 800-61 Rev. 2: preparation → detection and analysis → containment, eradication and recovery → post-incident activity (applying lessons learned). Rev. 3, published in April 2025, was restructured around the functions of NIST CSF 2.0 (such as Detect, Respond and Recover), but the thinking behind this flow is still a useful reference.",
      "Containment: to stop the damage spreading, you isolate infected devices from the network, for example. To preserve evidence, however, it is sometimes necessary to keep the device powered on so that the information in memory is not lost.",
      "Eradication: removing the malware and the route of intrusion. Recovery: confirming that things are safe and bringing systems back.",
      "CSIRT: the team within an organization that handles incident response. It acts as the point of contact inside and outside the organization and shares information.",
      "Forensics: preserving evidence and investigating technically what happened. A record of how the evidence was handled (the chain of custody) is kept."
     ],
     "key_points": [
      "Preparation → detection and analysis → containment, eradication and recovery → post-incident activity",
      "Contain with evidence preservation in mind",
      "The CSIRT is at the center of the response"
     ],
     "keywords": [
      "incident response",
      "CSIRT",
      "NIST SP 800-61",
      "containment",
      "forensics",
      "evidence preservation"
     ]
    },
    {
     "id": "A04",
     "category": "Design",
     "title": "Zero trust and defense in depth",
     "summary": "An approach that drops the assumption that \"the internal network is safe\" and verifies every access.",
     "content": [
      "Traditional perimeter defense: trust the internal network and protect the boundary with the outside (the firewall).",
      "As cloud services and remote work spread, the boundary became blurred, and there was the problem that once an attacker got in, the damage spread easily inside.",
      "Zero trust: \"never trust, always verify\". The user, the device, the location and so on are checked every time, and only the minimum necessary access is allowed (NIST SP 800-207).",
      "Examples of building blocks: strong authentication (MFA), device health checks, micro-segmentation, EDR (detection and response on endpoints), and continuous monitoring.",
      "Defense in depth: layering several controls so that if one is breached, the next one can stop the attack. It is used together with zero trust."
     ],
     "key_points": [
      "Never trust, always verify",
      "The limits of perimeter defense",
      "Defense in depth removes single points of failure"
     ],
     "keywords": [
      "zero trust",
      "perimeter defense",
      "defense in depth",
      "micro-segmentation",
      "EDR",
      "NIST SP 800-207"
     ]
    },
    {
     "id": "A05",
     "category": "Monitoring",
     "title": "SOC, SIEM and attack analysis (MITRE ATT&CK)",
     "summary": "Collecting and analyzing logs from across an organization to detect and analyze attacks.",
     "content": [
      "SOC (security operations center): a team or facility dedicated to security monitoring.",
      "SIEM: a system that collects logs from many kinds of devices, correlates them, and detects signs of attack.",
      "Cyber kill chain: a model that divides an attack into the stages \"reconnaissance → weaponization → delivery → exploitation → installation → command and control → actions on objectives\". The earlier the chain is broken, the smaller the damage.",
      "MITRE ATT&CK: a knowledge base that organizes the tactics (goals) and techniques (means) of real attackers. It is used, for example, to check how well your detection rules cover them.",
      "IoC (indicator of compromise): a clue that points to a compromise, such as a malicious IP address or a file hash. IoCs are shared as threat intelligence."
     ],
     "key_points": [
      "A SIEM correlates logs",
      "Break the kill chain at an early stage",
      "ATT&CK gives a systematic view of attack techniques",
      "IoCs reveal compromises"
     ],
     "keywords": [
      "SOC",
      "SIEM",
      "cyber kill chain",
      "MITRE ATT&CK",
      "IoC",
      "threat intelligence"
     ],
     "reference_url": "https://attack.mitre.org/"
    },
    {
     "id": "A06",
     "category": "Cryptography",
     "title": "How TLS works and forward secrecy",
     "summary": "Understand what TLS, the protocol behind HTTPS, protects and how.",
     "content": [
      "TLS is a protocol that combines server authentication (certificates), key exchange, encrypted communication and tamper detection.",
      "TLS 1.3 removed old and dangerous cipher suites and made the handshake faster. TLS 1.0 and 1.1 are deprecated.",
      "(EC)DHE (ephemeral Diffie-Hellman key exchange) is used for key exchange.",
      "Forward secrecy (PFS): because a throwaway key is created for each session, past communications cannot be decrypted even if the server's private key leaks later.",
      "HSTS: makes the browser remember that \"this site must always be reached over HTTPS\", which prevents downgrade attacks to HTTP."
     ],
     "key_points": [
      "TLS 1.3 is recommended, 1.0 and 1.1 are deprecated",
      "(EC)DHE provides forward secrecy",
      "HSTS prevents downgrade attacks"
     ],
     "keywords": [
      "TLS",
      "TLS 1.3",
      "forward secrecy",
      "PFS",
      "ECDHE",
      "HSTS"
     ]
    },
    {
     "id": "A07",
     "category": "Cloud",
     "title": "Cloud security and the shared responsibility model",
     "summary": "In the cloud, the provider and the customer each protect a different part.",
     "content": [
      "Shared responsibility model: the cloud provider protects \"the cloud itself\" (data centers, physical equipment and so on), and the customer protects \"what they put in the cloud\" (data, configuration and accounts).",
      "Going from IaaS to PaaS to SaaS, the provider covers more and the customer covers less. In every model, however, managing data and accounts is the customer's responsibility.",
      "Most cloud incidents come from \"misconfiguration\", such as storage that was set to public by mistake. CSPM (automated configuration checking) is used to check continuously.",
      "In IAM (identity and access management), apply least privilege strictly. Do not use the root (administrator) account for everyday work, and protect it with MFA.",
      "Also watch out for the accident of writing API keys or access keys in source code and pushing it to a public repository."
     ],
     "key_points": [
      "The provider protects the cloud itself, the customer protects what is in it",
      "Most incidents are misconfigurations",
      "Least privilege in IAM, MFA on root",
      "Do not write keys in code"
     ],
     "keywords": [
      "shared responsibility model",
      "IaaS",
      "PaaS",
      "SaaS",
      "IAM",
      "CSPM",
      "misconfiguration"
     ]
    },
    {
     "id": "A08",
     "category": "Secure development",
     "title": "Secure coding (Python)",
     "summary": "The main points to watch when developing in Python.",
     "content": [
      "Use placeholders for SQL: pass values separately, as in cursor.execute(\"SELECT * FROM users WHERE id = ?\", (user_id,)), and do not build the statement by joining strings.",
      "Running OS commands: pass the arguments as a list, as in subprocess.run([\"ls\", path]), and do not pass user input to shell=True.",
      "Do not pass external input to eval() or exec(). Do not load untrusted data with pickle (it can run arbitrary code).",
      "Do not write secrets (such as API keys) directly in code. Manage them with environment variables or a .env file (added to .gitignore).",
      "Random numbers: use the secrets module, not random, to generate passwords and tokens.",
      "Check dependencies for vulnerabilities regularly with tools such as pip-audit, and inspect your code with a static analysis tool (such as Bandit)."
     ],
     "key_points": [
      "Use placeholders for SQL",
      "Do not pass external input to shell=True, eval or pickle",
      "Keep secrets in environment variables",
      "Generate tokens with secrets",
      "Check with pip-audit and Bandit"
     ],
     "keywords": [
      "secure coding",
      "Python",
      "placeholder",
      "subprocess",
      "secrets",
      "pickle",
      "pip-audit",
      "Bandit"
     ]
    },
    {
     "id": "A09",
     "category": "Management and operations",
     "title": "Vulnerability management (CVE and CVSS)",
     "summary": "Vulnerabilities that are found are identified, assessed and prioritized before they are dealt with.",
     "content": [
      "CVE: a worldwide common identifier given to publicly disclosed vulnerabilities (for example CVE-2021-44228).",
      "CVSS: a common standard that rates the severity of a vulnerability from 0.0 to 10.0. It is calculated from how easy the attack is and how large the impact is.",
      "JVN: a portal site that publishes vulnerability information for software used in Japan (run by JPCERT/CC and IPA).",
      "Priority is decided not only by the CVSS score but also by whether the vulnerability is actually being exploited (for example CISA's KEV catalog), whether you use the product, and whether it is exposed to the internet.",
      "With an SBOM (software bill of materials) you know which libraries and versions you use, so you can check the impact quickly when a new vulnerability appears."
     ],
     "key_points": [
      "CVE = identifier, CVSS = severity",
      "JVN for information relevant to Japan",
      "Consider real-world exploitation when prioritizing",
      "Track components with an SBOM"
     ],
     "keywords": [
      "CVE",
      "CVSS",
      "JVN",
      "KEV",
      "SBOM",
      "vulnerability management"
     ],
     "reference_url": "https://jvn.jp/"
    },
    {
     "id": "A10",
     "category": "Threats",
     "title": "Supply chain attacks and current ransomware trends",
     "summary": "Attacks that go through business partners or software supply routes, and organized ransomware attacks.",
     "content": [
      "Supply chain attack: reaching the real target through a business partner or subsidiary with weaker security, or through the mechanism for updating and distributing software.",
      "Other techniques include inserting malicious code into open-source packages and publishing packages with similar names (typosquatting).",
      "Today's ransomware attacks mostly use \"double extortion\": besides encrypting data, the attackers threaten to publish data they stole beforehand.",
      "Many reported cases start from vulnerabilities or weak authentication in VPN devices and Remote Desktop.",
      "Defenses: checking security requirements including those of business partners, checking where packages come from and their names, patching internet-facing devices quickly, offline backups, and incident response exercises.",
      "IPA's \"10 Major Security Threats\", published every year in Japan, shows the main threats of that year."
     ],
     "key_points": [
      "Attacks that go through weaker partners or distribution routes",
      "Double-extortion ransomware",
      "VPN and RDP are common entry points",
      "Check current trends in IPA's 10 Major Security Threats"
     ],
     "keywords": [
      "supply chain attack",
      "typosquatting",
      "double extortion",
      "ransomware",
      "10 Major Security Threats"
     ],
     "reference_url": "https://www.ipa.go.jp/security/10threats/"
    },
    {
     "id": "A11",
     "category": "Design",
     "title": "OAuth 2.0 and OpenID Connect",
     "summary": "The mechanisms behind \"sign in with another service's account\" and permission to use APIs, and how to use them safely.",
     "content": [
      "OAuth 2.0 is a framework for authorization. It gives an app limited access to an API (an access token) without handing the user's password to the app.",
      "OpenID Connect (OIDC) is a specification that adds authentication on top of OAuth 2.0. It issues an ID token (in JWT format) that says who the user is. Using only an access token to identify the user is a misuse.",
      "The current recommendation is the authorization code flow combined with PKCE. PKCE stops an attacker from exchanging an intercepted authorization code for tokens. The implicit flow is not recommended.",
      "Validate the redirect URI by exact match against the one registered in advance, and prevent CSRF with the state parameter. Loose matching leads to authorization codes or tokens being intercepted.",
      "The party that receives a JWT verifies the signature, the issuer (iss), the audience (aud) and the expiry (exp). It fixes the algorithm on its own side and does not leave it to the token's header (to prevent attacks such as alg=none)."
     ],
     "key_points": [
      "OAuth 2.0 = authorization, OpenID Connect = authentication",
      "Use the authorization code flow with PKCE",
      "Exact-match redirect URIs, and state against CSRF",
      "Verify a JWT's signature, iss, aud and exp"
     ],
     "keywords": [
      "OAuth 2.0",
      "OpenID Connect",
      "PKCE",
      "access token",
      "ID token",
      "JWT"
     ]
    },
    {
     "id": "A12",
     "category": "Cloud",
     "title": "Container and Kubernetes security",
     "summary": "Containers are less isolated than virtual machines, so you protect three things: the image, the runtime settings and the platform.",
     "content": [
      "Containers share the host's OS kernel. Because they are less isolated than virtual machines, a kernel vulnerability or a dangerous setting can let an attacker break out of the container to the host (a container escape).",
      "Images: use a trusted, minimal base image, scan for vulnerabilities and verify signatures. Do not put passwords or API keys in an image.",
      "Runtime: run as a non-root user, avoid privileged mode and mounting host directories, and make the root file system read-only.",
      "Kubernetes: apply least privilege with RBAC, limit communication between Pods to what is needed with network policies, and reject Pods with dangerous settings through admission control. Encrypt Secrets at rest.",
      "It is also important not to expose the API server or management consoles to the internet unprotected, and to collect audit logs."
     ],
     "key_points": [
      "Containers share the host's kernel",
      "Images: minimal, scanned and signature-verified",
      "Run as non-root and without privileges",
      "RBAC, network policies and admission control"
     ],
     "keywords": [
      "container",
      "Kubernetes",
      "container escape",
      "RBAC",
      "network policy",
      "image scanning"
     ]
    }
   ]
  },
  "expert": {
   "level": "expert",
   "level_name": "Expert",
   "description": "Highly specialized topics handled by security professionals, such as exploiting and mitigating vulnerabilities, attacks on identity infrastructure, malware analysis and detection engineering (for people who have finished the advanced level)",
   "lessons": [
    {
     "id": "E01",
     "category": "Vulnerabilities and mitigations",
     "title": "Memory corruption vulnerabilities and mitigations",
     "summary": "Understand how memory corruption such as buffer overflows is exploited and how it is defended against.",
     "content": [
      "In languages where you manage memory yourself, such as C and C++, memory corruption vulnerabilities occur, such as buffer overflows (writing beyond the allocated area) and use after free (using memory that has already been freed).",
      "In a stack buffer overflow, the return address of a function can be overwritten to take over the program's flow of execution.",
      "Typical mitigations: stack canaries (detecting changes to a value placed just before the return address), DEP/NX (not allowing code placed in data areas to run) and ASLR (randomizing the memory layout each time).",
      "ROP (return-oriented programming) chains together fragments of instructions already in the program (gadgets) and runs them, which gets around DEP/NX. ASLR is defeated by combining the attack with a separate vulnerability that leaks addresses (an information leak).",
      "More fundamental measures are control-flow integrity (CFI, such as shadow stacks) and moving to memory-safe languages such as Rust. Mitigations make attacks harder, but the vulnerability itself still has to be fixed."
     ],
     "key_points": [
      "Overwriting the return address takes over execution",
      "Stack canaries, DEP/NX and ASLR",
      "ROP gets around DEP/NX, and an information leak defeats ASLR",
      "Memory-safe languages are the fundamental measure"
     ],
     "keywords": [
      "buffer overflow",
      "use after free",
      "ROP",
      "ASLR",
      "DEP/NX",
      "stack canary",
      "CFI"
     ]
    },
    {
     "id": "E02",
     "category": "Identity infrastructure",
     "title": "Attacks on Active Directory and how to defend it",
     "summary": "How Active Directory, the center of account management in an organization, is targeted after an intrusion, and how to defend it.",
     "content": [
      "Active Directory (AD) is the platform many organizations use to manage accounts and permissions centrally. After getting into an ordinary user's device, attackers move laterally, aiming for AD administrator rights (domain admin).",
      "Pass-the-hash: an NTLM hash stolen from a device's memory or elsewhere is used for authentication as it is, in place of the password. The more devices administrators sign in to, the more chances there are to steal one.",
      "Kerberoasting: taking advantage of the fact that any domain user can request service tickets, the attacker takes tickets away and cracks the service account's password offline.",
      "Golden ticket: the attacker steals the key of the krbtgt account and forges authentication tickets (TGTs) for any user. It means the whole domain is compromised, and recovery involves changing the krbtgt password twice.",
      "Defenses: split administrator accounts into tiers, and do not let higher-tier administrators sign in to lower-tier devices (the tier model). Use long random passwords or gMSAs for service accounts. Use LAPS to give each device a different local administrator password. Monitor for unusual ticket requests and abuse of directory replication (DCSync)."
     ],
     "key_points": [
      "The attacker's goal is domain admin",
      "Pass-the-hash uses a stolen hash for authentication as it is",
      "Kerberoasting cracks service accounts offline",
      "Defend with the tier model, gMSAs and LAPS"
     ],
     "keywords": [
      "Active Directory",
      "Kerberos",
      "pass-the-hash",
      "Kerberoasting",
      "golden ticket",
      "DCSync",
      "LAPS"
     ]
    },
    {
     "id": "E03",
     "category": "Analysis",
     "title": "Malware analysis (static and dynamic analysis)",
     "summary": "Techniques for finding out what malware does and extracting information that can be used for detection and response.",
     "content": [
      "The aim of malware analysis is to find out what the malware does (its functions), what it communicates with, and how it can be detected and removed, and to produce IoCs and detection rules.",
      "Static analysis: examining the malware without running it. Start by checking the hash, the strings it contains and the functions it imports, and read the code with a disassembler or decompiler if needed.",
      "Dynamic analysis: actually running it in an isolated environment (a sandbox or an analysis virtual machine) and observing its behavior in files, the registry, processes and network traffic.",
      "Much malware hinders static analysis with packing (compression or encryption) and obfuscation, and tries to escape dynamic analysis by detecting virtual machines or debuggers, or by waiting a long time. That is why the two are combined.",
      "Do the analysis in a dedicated environment cut off from the production network. YARA rules are a format for classifying and detecting malware by features such as strings and byte sequences."
     ],
     "key_points": [
      "Static analysis = examine without running; dynamic analysis = run and observe",
      "Combine both, because of packing and anti-analysis tricks",
      "Work in an isolated, dedicated environment",
      "Turn the results into IoCs and YARA rules"
     ],
     "keywords": [
      "static analysis",
      "dynamic analysis",
      "sandbox",
      "packing",
      "obfuscation",
      "YARA",
      "disassembly"
     ]
    },
    {
     "id": "E04",
     "category": "Monitoring",
     "title": "Detection engineering and threat hunting",
     "summary": "The work of building and maintaining rules that find attacks, and the activity of looking for traces of attacks without waiting for alerts.",
     "content": [
      "Detection engineering is the ongoing work of designing, testing and improving the rules that find attacks. \"Detection as code\", in which rules are managed as code and changes are reviewed and tested, is spreading.",
      "The Pyramid of Pain: attackers can easily change hash values and IP addresses, but their methods (TTPs) are hard to change. The more a detection is based on methods, the more it costs the attacker.",
      "Attackers misuse legitimate tools that come with the OS (such as PowerShell) to stay unnoticed (living off the land). Detection needs to focus on behavior, not on the features of files.",
      "Sigma is a common format for detection rules that does not depend on a particular product. Rules are converted into each SIEM's query language.",
      "Threat hunting does not wait for alerts: it starts from a hypothesis that \"we may already have been breached\" and searches the logs for traces of an attack. Methods that are found become new detection rules. It also involves tuning false positives and checking coverage against MITRE ATT&CK."
     ],
     "key_points": [
      "Detection based on methods (TTPs) is effective",
      "Detect the misuse of legitimate tools by behavior",
      "Sigma = a product-independent format for detection rules",
      "Threat hunting starts from a hypothesis"
     ],
     "keywords": [
      "detection engineering",
      "threat hunting",
      "Pyramid of Pain",
      "TTP",
      "living off the land",
      "Sigma",
      "detection as code"
     ]
    },
    {
     "id": "E05",
     "category": "Cryptography",
     "title": "Pitfalls in implementing cryptography, and post-quantum cryptography",
     "summary": "Even secure cryptography is broken when it is used wrongly. This lesson also covers the move to new cryptography that prepares for quantum computers.",
     "content": [
      "Even a secure algorithm is broken when it is used wrongly. The basic rule is not to invent your own cryptography, and to use authenticated encryption (AEAD, such as AES-GCM or ChaCha20-Poly1305) from a trusted library.",
      "Nonce reuse: in AES-GCM, using the same pair of key and nonce (a value used only once) again leaks information about the plaintext and also breaks tamper detection. In ECB mode, identical plaintext blocks become identical ciphertext, so patterns in the data remain.",
      "Padding oracle attack: in CBC mode, if differences in errors or the like reveal whether the padding was correct on decryption, the plaintext can be recovered without the key. Side-channel attack: secrets can be inferred from differences such as processing time, so comparisons of secret values are done in constant time.",
      "If a large-scale quantum computer is built, Shor's algorithm will break RSA and elliptic curve cryptography. Symmetric-key cryptography and hash functions can cope by using longer keys and outputs (such as AES-256).",
      "In 2024 NIST published ML-KEM (key establishment, FIPS 203), ML-DSA (signatures, FIPS 204) and SLH-DSA (signatures, FIPS 205) as standards for post-quantum cryptography (PQC). To prepare for attacks that collect ciphertext now and decrypt it in the future (harvest now, decrypt later), migration is under way using designs that make it easy to swap cryptography (crypto-agility) and combinations with conventional methods (hybrid)."
     ],
     "key_points": [
      "Do not invent your own cryptography; use authenticated encryption (AEAD)",
      "Never reuse a nonce",
      "Information leaks through differences in errors and processing time",
      "Quantum computers will break RSA and elliptic curve cryptography, so migrate to PQC"
     ],
     "keywords": [
      "AEAD",
      "AES-GCM",
      "nonce",
      "padding oracle attack",
      "side-channel attack",
      "post-quantum cryptography",
      "ML-KEM",
      "crypto-agility"
     ],
     "reference_url": "https://csrc.nist.gov/projects/post-quantum-cryptography"
    },
    {
     "id": "E06",
     "category": "Cloud",
     "title": "Advanced attacks on the cloud and how to defend against them",
     "summary": "In the cloud, identities and permissions are at the center of attack and defense. Learn the typical attack paths and countermeasures.",
     "content": [
      "In the cloud, identity (IAM) is at the center of defense, more than the network perimeter. Attackers use leaked access keys and excessive permissions as a foothold and widen their permissions from there.",
      "Abuse of the metadata service: a virtual machine can obtain temporary credentials from a special internal address (169.254.169.254). If a web app has an SSRF vulnerability, these credentials can be stolen. A method that requires obtaining a token first, such as AWS IMDSv2, makes them hard to obtain with a simple SSRF.",
      "IAM privilege escalation: with permission to rewrite policies, or to pass a more powerful role to a service (such as PassRole), a user can give themselves the equivalent of administrator rights. Watch out for combinations of permissions that look harmless on their own.",
      "Confused deputy: in the mechanism for assuming a role in another account, a third-party service is tricked into accessing a different customer's resources. It is prevented with conditions such as an external ID.",
      "Defenses: get rid of long-lived access keys and use temporary credentials. Keep reviewing least privilege. Record activity logs (such as AWS CloudTrail) in all regions and keep them in a separate account. Forbid dangerous operations with organization-wide guardrails."
     ],
     "key_points": [
      "Identity (IAM) is the center of cloud defense",
      "Credentials can be stolen through SSRF and the metadata service",
      "Watch for privilege escalation through combinations of permissions",
      "Temporary credentials, least privilege and activity logs"
     ],
     "keywords": [
      "IAM",
      "metadata service",
      "SSRF",
      "IMDSv2",
      "privilege escalation",
      "confused deputy",
      "CloudTrail"
     ]
    }
   ]
  }
 },
 "questions": {
  "beginner": [
   {
    "id": "BQ001",
    "lesson_id": "B01",
    "type": "multiple_choice",
    "question": "Which element of security means \"keeping information visible only to people who are allowed to see it\"?",
    "choices": [
     "Confidentiality",
     "Integrity",
     "Availability",
     "Reliability"
    ],
    "answer": 0,
    "explanation": "Confidentiality means that only authorized people can access the information. Integrity means it has not been tampered with, and availability means it can be used when needed."
   },
   {
    "id": "BQ002",
    "lesson_id": "B01",
    "type": "multiple_choice",
    "question": "A server failed and a web service became unusable. Which element of CIA was lost?",
    "choices": [
     "Confidentiality",
     "Integrity",
     "Availability",
     "None of them"
    ],
    "answer": 2,
    "explanation": "When something cannot be used when it is needed, \"availability\" has been lost."
   },
   {
    "id": "BQ003",
    "lesson_id": "B02",
    "type": "multiple_choice",
    "question": "Which is the most appropriate way to manage passwords?",
    "choices": [
     "Use the same password on every service so it is easy to remember",
     "Use your birthday",
     "Use a different long password for each service and manage them with a password manager",
     "Save them in plain text in a notes app and keep it on screen"
    ],
    "answer": 2,
    "explanation": "If you reuse a password, a leak from one service lets attackers log in to the others. Using a different long password for each service, managed with a password manager, is effective."
   },
   {
    "id": "BQ004",
    "lesson_id": "B02",
    "type": "multiple_choice",
    "question": "Which combination counts as multi-factor authentication?",
    "choices": [
     "A password and a security question",
     "A password and a verification code sent to your smartphone",
     "Entering the password twice",
     "An ID and a password"
    ],
    "answer": 1,
    "explanation": "It combines different kinds of factors: a password (knowledge) and a smartphone (possession). A password and a security question are both \"knowledge\", so they are not multi-factor."
   },
   {
    "id": "BQ005",
    "lesson_id": "B03",
    "type": "multiple_choice",
    "question": "Which malware encrypts files so they cannot be used and demands money to restore them?",
    "choices": [
     "Worm",
     "Spyware",
     "Ransomware",
     "Adware"
    ],
    "answer": 2,
    "explanation": "Ransomware is malware that encrypts files and demands a ransom."
   },
   {
    "id": "BQ006",
    "lesson_id": "B03",
    "type": "multiple_choice",
    "question": "Which malware does not attach itself to other files, and spreads copies of itself over a network on its own?",
    "choices": [
     "Virus",
     "Worm",
     "Trojan horse",
     "Spyware"
    ],
    "answer": 1,
    "explanation": "A worm runs on its own and multiplies over the network. A virus differs in that it attaches itself to other files."
   },
   {
    "id": "BQ007",
    "lesson_id": "B04",
    "type": "multiple_choice",
    "question": "You receive an SMS saying \"Your account will be suspended. Please confirm at the following URL within 24 hours.\" What is the appropriate response?",
    "choices": [
     "Open the URL right away and log in",
     "Reply to the SMS to check whether it is genuine",
     "Do not open the URL. Go to the service yourself from the official app or a bookmark and check",
     "Forward it to family and friends as a warning (with the URL as it is)"
    ],
    "answer": 2,
    "explanation": "Wording that rushes you is typical of phishing (smishing). Do not use the link in the message. Check from the official app or a bookmark."
   },
   {
    "id": "BQ008",
    "lesson_id": "B04",
    "type": "multiple_choice",
    "question": "What is phishing by SMS (text message) called?",
    "choices": [
     "Smishing",
     "Vishing",
     "Pharming",
     "Skimming"
    ],
    "answer": 0,
    "explanation": "SMS + phishing gives the name smishing. Vishing uses voice calls."
   },
   {
    "id": "BQ009",
    "lesson_id": "B05",
    "type": "multiple_choice",
    "question": "What do you call an attack that targets a software vulnerability after it has been discovered but before a fix has been released?",
    "choices": [
     "Brute-force attack",
     "Zero-day attack",
     "DoS attack",
     "Dictionary attack"
    ],
    "answer": 1,
    "explanation": "If the day the fix is provided is counted as day one, the attack takes place before that (on day zero), so it is called a zero-day attack."
   },
   {
    "id": "BQ010",
    "lesson_id": "B05",
    "type": "multiple_choice",
    "question": "What is the main danger of continuing to use an OS whose support has ended?",
    "choices": [
     "The screen becomes dark",
     "Newly found vulnerabilities are not fixed",
     "It can no longer connect to the internet",
     "Files are deleted automatically"
    ],
    "answer": 1,
    "explanation": "Once support ends, updates are no longer provided, so new vulnerabilities are left open and the system becomes easier to attack."
   },
   {
    "id": "BQ011",
    "lesson_id": "B06",
    "type": "multiple_choice",
    "question": "Which is the correct description of the \"3-2-1 rule\" for backups?",
    "choices": [
     "Save 2 files on 1 PC once every 3 days",
     "Keep 3 copies of the data, store them on 2 kinds of media, and keep 1 in another place",
     "Have 3 people check, save twice, and keep for 1 year",
     "Save 3 generations to 1 cloud every 2 hours"
    ],
    "answer": 1,
    "explanation": "The 3-2-1 rule is 3 copies, 2 kinds of media, and 1 in another place (offline or in the cloud)."
   },
   {
    "id": "BQ012",
    "lesson_id": "B06",
    "type": "multiple_choice",
    "question": "Which way of backing up is especially effective against ransomware?",
    "choices": [
     "Save only to an external HDD that is always connected to the PC",
     "Copy to another folder on the same PC",
     "After backing up, keep the backup disconnected from the network and the PC",
     "Take no backups and rely on security software alone"
    ],
    "answer": 2,
    "explanation": "An always-connected backup may be encrypted by ransomware along with the original. A disconnected (offline) backup is effective."
   },
   {
    "id": "BQ013",
    "lesson_id": "B07",
    "type": "multiple_choice",
    "question": "Which statement is correct about a site whose URL begins with \"https://\"?",
    "choices": [
     "It is always a genuine, safe site",
     "The communication is encrypted",
     "It never contains viruses",
     "It is always safe to enter personal information"
    ],
    "answer": 1,
    "explanation": "HTTPS indicates that the communication is encrypted, but it does not guarantee that the site is genuine. Fake sites can use HTTPS too."
   },
   {
    "id": "BQ014",
    "lesson_id": "B07",
    "type": "multiple_choice",
    "question": "Which is an appropriate way to use a cafe's public Wi-Fi that has no password?",
    "choices": [
     "Make a bank transfer by online banking",
     "Use a VPN, or avoid important operations",
     "Share a folder with everyone",
     "Turn off security software temporarily"
    ],
    "answer": 1,
    "explanation": "On unencrypted public Wi-Fi, others may be able to eavesdrop on your traffic. Use a VPN or avoid important operations."
   },
   {
    "id": "BQ015",
    "lesson_id": "B08",
    "type": "multiple_choice",
    "question": "When you post a photo on social media, which of these is likely to reveal where you live?",
    "choices": [
     "The size of the photo",
     "The photo's location data and the scenery in the background",
     "The file name of the photo",
     "The day of the week you posted"
    ],
    "answer": 1,
    "explanation": "A place can be identified from the location data embedded in a photo (Exif) or from buildings and scenery in the background."
   },
   {
    "id": "BQ016",
    "lesson_id": "B08",
    "type": "multiple_choice",
    "question": "What do you call the situation where information published on the internet can never be fully deleted because it is copied and spread?",
    "choices": [
     "Digital tattoo",
     "Digital detox",
     "Digital signage",
     "Digital twin"
    ],
    "answer": 0,
    "explanation": "It is called a \"digital tattoo\" because, like a tattoo, it cannot be removed."
   },
   {
    "id": "BQ017",
    "lesson_id": "B01",
    "type": "multiple_choice",
    "question": "Product prices on a website were changed by someone without permission. Which element of CIA was lost?",
    "choices": [
     "Availability",
     "Integrity",
     "Confidentiality",
     "Anonymity"
    ],
    "answer": 1,
    "explanation": "The information is no longer correct (it was tampered with), so integrity has been lost."
   },
   {
    "id": "BQ018",
    "lesson_id": "B01",
    "type": "multiple_choice",
    "question": "Someone dropped a USB memory stick containing customer information, and a third party who picked it up saw the contents. Which element of CIA was lost?",
    "choices": [
     "Confidentiality",
     "Reliability",
     "Availability",
     "Integrity"
    ],
    "answer": 0,
    "explanation": "The information was seen by someone who was not authorized, so confidentiality has been lost."
   },
   {
    "id": "BQ019",
    "lesson_id": "B01",
    "type": "multiple_choice",
    "question": "Which measure is the most appropriate for improving availability?",
    "choices": [
     "Putting a password on a file",
     "Adding a digital signature to data",
     "Running two servers so that if one stops, the other keeps working",
     "Encrypting communication"
    ],
    "answer": 2,
    "explanation": "Availability means \"being usable when needed\". Passwords and encryption mainly protect confidentiality, and digital signatures mainly protect integrity."
   },
   {
    "id": "BQ020",
    "lesson_id": "B02",
    "type": "multiple_choice",
    "question": "What do you call an attack that uses a list of IDs and passwords leaked from one company to try logging in to other services one after another?",
    "choices": [
     "Credential stuffing attack",
     "DoS attack",
     "Watering hole attack",
     "Zero-day attack"
    ],
    "answer": 0,
    "explanation": "This attack takes advantage of reused passwords. Using a different password for each service is the defense."
   },
   {
    "id": "BQ021",
    "lesson_id": "B02",
    "type": "multiple_choice",
    "question": "Which of the following passwords is the hardest to guess?",
    "choices": [
     "password123",
     "19950812 (your own birthday)",
     "Tanaka2025 (family name + year)",
     "ringo-sora-tokei-kame-27 (a long phrase of unrelated words)"
    ],
    "answer": 3,
    "explanation": "Length matters most for a password. Common words and personal information such as birthdays and names are easy to guess."
   },
   {
    "id": "BQ022",
    "lesson_id": "B02",
    "type": "multiple_choice",
    "question": "Which of these is a \"possession\" factor in multi-factor authentication?",
    "choices": [
     "A fingerprint",
     "The answer to a security question",
     "A password",
     "An authenticator app on a smartphone"
    ],
    "answer": 3,
    "explanation": "Passwords and security questions are \"knowledge\", a fingerprint is \"biometrics\", and a smartphone or security key is \"possession\"."
   },
   {
    "id": "BQ023",
    "lesson_id": "B03",
    "type": "multiple_choice",
    "question": "Which malware gets itself installed by pretending to be useful software and then acts maliciously behind the scenes?",
    "choices": [
     "Trojan horse",
     "Freeware",
     "Worm",
     "Ransomware"
    ],
    "answer": 0,
    "explanation": "It is named after the wooden horse in Greek mythology. It gets in by pretending to be useful software. Freeware simply means free software and is not malware."
   },
   {
    "id": "BQ024",
    "lesson_id": "B03",
    "type": "multiple_choice",
    "question": "Which malware collects information such as what you type and your browsing history and sends it out without you noticing?",
    "choices": [
     "Freeware",
     "Worm",
     "Ransomware",
     "Spyware"
    ],
    "answer": 3,
    "explanation": "Spyware secretly watches and sends out information. A keylogger, which records keystrokes, is one kind."
   },
   {
    "id": "BQ025",
    "lesson_id": "B03",
    "type": "multiple_choice",
    "question": "Which of these is NOT an appropriate way to prevent malware infection?",
    "choices": [
     "Keeping antivirus software enabled",
     "Keeping the OS and software up to date",
     "Not opening attachments in suspicious emails",
     "Eagerly trying free software of unknown origin"
    ],
    "answer": 3,
    "explanation": "Software of unknown origin may have malware planted in it. Get software from official sites and official stores."
   },
   {
    "id": "BQ026",
    "lesson_id": "B04",
    "type": "multiple_choice",
    "question": "Which is a common feature of phishing emails?",
    "choices": [
     "They contain no links at all",
     "They use wording that stirs up anxiety and haste, such as \"urgent\" or \"account suspended\"",
     "Your full name is written correctly",
     "They tell you to check from the official app"
    ],
    "answer": 1,
    "explanation": "Phishing rushes you so that you cannot judge calmly. Note that even an email with your correct name may be a fake that uses leaked information."
   },
   {
    "id": "BQ027",
    "lesson_id": "B04",
    "type": "multiple_choice",
    "question": "You entered your ID and password on a phishing site. What is the most appropriate thing to do first?",
    "choices": [
     "Change the password right away from the official site, and also change it on other services where you use the same password",
     "Wait and see for a while",
     "Reply to the email and ask them to delete the information",
     "Visit the fake site again and cancel what you entered"
    ],
    "answer": 0,
    "explanation": "Change the password immediately to prevent damage. If you entered card details, contact the card company too."
   },
   {
    "id": "BQ028",
    "lesson_id": "B04",
    "type": "multiple_choice",
    "question": "You receive an email claiming to be from your bank. What is the most reliable way to make sure you reach the real site?",
    "choices": [
     "Check that the sender's display name is the bank's name",
     "Do not use the link in the email. Go there yourself from a bookmark or the official app",
     "Check that the linked page shows a padlock (HTTPS)",
     "Check that the email's design looks just like the real one"
    ],
    "answer": 1,
    "explanation": "Fake sites can use HTTPS, and designs and display names can be copied. Going in yourself through an entrance you trust is the reliable way."
   },
   {
    "id": "BQ029",
    "lesson_id": "B05",
    "type": "multiple_choice",
    "question": "What do you call a program distributed to fix a vulnerability in software?",
    "choices": [
     "Malware",
     "Patch (fix)",
     "Firewall",
     "Plugin"
    ],
    "answer": 1,
    "explanation": "Applying a patch (security update) closes the vulnerability that was found."
   },
   {
    "id": "BQ030",
    "lesson_id": "B05",
    "type": "multiple_choice",
    "question": "Which is the right way to think about OS and app updates?",
    "choices": [
     "Never update, because changes in behavior are a nuisance",
     "Updating everything once a year is enough",
     "Apply updates as soon as possible after they are released (turn on automatic updates)",
     "Updates are unnecessary if you have antivirus software"
    ],
    "answer": 2,
    "explanation": "Attackers go after disclosed vulnerabilities right away. Turn on automatic updates and apply them early."
   },
   {
    "id": "BQ031",
    "lesson_id": "B05",
    "type": "multiple_choice",
    "question": "Which is the correct description of a \"vulnerability\"?",
    "choices": [
     "A security weakness or flaw in software or a system",
     "Software that manages passwords",
     "A kind of computer virus",
     "A mechanism that encrypts communication"
    ],
    "answer": 0,
    "explanation": "A vulnerability is also called a security hole. If attackers exploit it, it leads to unauthorized access or malware infection."
   },
   {
    "id": "BQ032",
    "lesson_id": "B06",
    "type": "multiple_choice",
    "question": "Which statement about backups is correct?",
    "choices": [
     "Once you have taken one, you never need to update it",
     "Take them regularly, and check that you can actually restore from them",
     "There is no need to check whether a backup can be restored",
     "Saving to the same drive as the original data is enough"
    ],
    "answer": 1,
    "explanation": "A backup is useless if you cannot restore from it when it counts. Taking backups regularly and testing restores are both important."
   },
   {
    "id": "BQ033",
    "lesson_id": "B06",
    "type": "multiple_choice",
    "question": "What is the problem with using only a cloud sync feature (which automatically keeps a folder on your PC and the cloud identical) in place of a backup?",
    "choices": [
     "Sync always has to be done by hand",
     "Syncing stops your communication being encrypted",
     "Photos cannot be stored in the cloud",
     "If a file is deleted or encrypted, that state may be reflected in the synced copy too"
    ],
    "answer": 3,
    "explanation": "Sync is a feature that \"makes things the same\", so accidental deletion and encryption by ransomware are reflected too. Use a feature that can go back to earlier versions, or keep a separate backup."
   },
   {
    "id": "BQ034",
    "lesson_id": "B06",
    "type": "multiple_choice",
    "question": "What should you do in advance in case your smartphone breaks or is lost?",
    "choices": [
     "Back up your photos and contacts regularly",
     "Turn off the screen lock",
     "Stop OS updates",
     "Write your password on paper and stick it on the device"
    ],
    "answer": 0,
    "explanation": "The photos and contacts on a phone can all be lost at once if it breaks or is lost. Back them up regularly to the cloud or a PC."
   },
   {
    "id": "BQ035",
    "lesson_id": "B07",
    "type": "multiple_choice",
    "question": "On public Wi-Fi, what is the danger of connecting to a fake access point that has the same name (SSID) as the genuine one?",
    "choices": [
     "The Wi-Fi becomes faster",
     "Your traffic may be eavesdropped on, or you may be led to fake sites",
     "Installed apps are deleted automatically",
     "The phone's battery just runs down faster"
    ],
    "answer": 1,
    "explanation": "A fake access point (an \"evil twin\") relays your traffic while eavesdropping on it or altering it."
   },
   {
    "id": "BQ036",
    "lesson_id": "B07",
    "type": "multiple_choice",
    "question": "Which is the best description of a VPN?",
    "choices": [
     "A mechanism that creates an encrypted, virtual private channel over the internet",
     "A mechanism that makes websites load faster",
     "A feature that generates passwords automatically",
     "Software that removes viruses"
    ],
    "answer": 0,
    "explanation": "With a VPN, third parties are less able to see your traffic, even on public Wi-Fi."
   },
   {
    "id": "BQ037",
    "lesson_id": "B07",
    "type": "multiple_choice",
    "question": "Which statement is correct about a website that shows a padlock (HTTPS)?",
    "choices": [
     "A padlock means you can be certain the site is safe",
     "Sites with a padlock do not store personal information",
     "The communication is encrypted, but the site itself is not necessarily genuine or safe",
     "You cannot be infected with a virus by viewing a site with a padlock"
    ],
    "answer": 2,
    "explanation": "These days many phishing sites use HTTPS too. The padlock only shows that \"the communication is encrypted\"."
   },
   {
    "id": "BQ038",
    "lesson_id": "B08",
    "type": "multiple_choice",
    "question": "Which information, if written on social media, is likely to be a hint for guessing your password or the answer to a \"security question\"?",
    "choices": [
     "Your favorite movie genre",
     "Your pet's name, your birthday, or the school you went to",
     "A comment on today's weather",
     "A general comment on the news"
    ],
    "answer": 1,
    "explanation": "Security questions often ask for things like \"your pet's name\" or \"the school you attended\". Be careful about making such information public."
   },
   {
    "id": "BQ039",
    "lesson_id": "B08",
    "type": "multiple_choice",
    "question": "What is the considerate thing to do when posting a photo taken with a friend on social media?",
    "choices": [
     "Add your friend's name and school",
     "Set the audience to \"public\"",
     "Post it without letting your friend know",
     "Ask the friend in the photo whether it is all right to post it"
    ],
    "answer": 3,
    "explanation": "Publishing a photo of someone else without permission can invade their privacy and cause trouble."
   },
   {
    "id": "BQ040",
    "lesson_id": "B08",
    "type": "multiple_choice",
    "question": "Someone you met on social media says \"I want to meet you\" or \"send me a photo\". What is the appropriate response?",
    "choices": [
     "Believe their profile and go to meet them alone",
     "Send a photo of your face as asked",
     "Trust them and tell them your home address",
     "Do not send personal information or photos, and if you are worried, talk to your family or someone you trust"
    ],
    "answer": 3,
    "explanation": "A social media profile is easy to fake. Photos you send can be misused or used to threaten you."
   },
   {
    "id": "BQ041",
    "lesson_id": "B09",
    "type": "multiple_choice",
    "question": "Which is the safest way to get a smartphone app?",
    "choices": [
     "Get it from the official app store",
     "Install a file sent by someone you do not know",
     "Download it from a link in an SMS",
     "Install a file that was recommended on a message board"
    ],
    "answer": 0,
    "explanation": "Official stores review apps, so malicious apps find it relatively hard to get in. Even so, check the ratings and the publisher."
   },
   {
    "id": "BQ042",
    "lesson_id": "B09",
    "type": "multiple_choice",
    "question": "A flashlight app asks for permission to access your contacts and SMS. What is the appropriate response?",
    "choices": [
     "Restart the phone and then allow it",
     "Do not allow it because the feature does not need it, and reconsider using the app at all",
     "Turn up the screen brightness and then allow it",
     "Allow everything because it seems convenient"
    ],
    "answer": 1,
    "explanation": "An app that asks for permissions unrelated to what it does may be a malicious app that steals information."
   },
   {
    "id": "BQ043",
    "lesson_id": "B09",
    "type": "multiple_choice",
    "question": "Which feature should you turn on in case your smartphone is lost or stolen?",
    "choices": [
     "A louder ringtone",
     "Find my device (remote lock and remote wipe)",
     "Automatic screen brightness",
     "Automatic game saves"
    ],
    "answer": 1,
    "explanation": "With find-my-device turned on, you can check the location, lock the phone remotely and erase its data if it is lost."
   },
   {
    "id": "BQ044",
    "lesson_id": "B09",
    "type": "multiple_choice",
    "question": "What must you do before selling or giving away a smartphone you no longer need?",
    "choices": [
     "Delete only the photos",
     "Replace the screen protector",
     "Sign out of your accounts and reset the device to erase the data",
     "Charge it to 100%"
    ],
    "answer": 2,
    "explanation": "If you do not reset it, the next owner may be able to see your photos, contacts and login information."
   },
   {
    "id": "BQ045",
    "lesson_id": "B09",
    "type": "multiple_choice",
    "question": "Which is an appropriate screen lock setting for a smartphone?",
    "choices": [
     "Set no screen lock because it is a nuisance",
     "Write the PIN on a sticky note and keep it in the phone case",
     "Set a PIN that is hard to guess, or biometrics such as fingerprint or face",
     "Use an easy PIN such as \"1111\" or \"1234\""
    ],
    "answer": 2,
    "explanation": "A simple PIN is guessed quickly. The screen lock is the first barrier protecting your information if the phone is lost."
   },
   {
    "id": "BQ046",
    "lesson_id": "B10",
    "type": "multiple_choice",
    "question": "While browsing a website, an alarm sounds and the screen says \"Your device is infected with a virus. Call this number now.\" What is the appropriate response?",
    "choices": [
     "Call the number shown right away",
     "Do not call. Close the browser (if it will not close, end it from Task Manager or restart)",
     "Pay the fee in the way shown on the screen",
     "Install remote-control software as instructed"
    ],
    "answer": 1,
    "explanation": "This is a fake warning from a tech support scam. The screen is just a web page, and in most cases closing the browser solves it."
   },
   {
    "id": "BQ047",
    "lesson_id": "B10",
    "type": "multiple_choice",
    "question": "Someone claiming to be from a support desk says \"Buy electronic money (a gift card) at a convenience store for the repair fee and tell me the number.\" Which is correct?",
    "choices": [
     "It is safe if you tell them only half of the number",
     "It is a typical scam, so you must not tell them the number",
     "It is a payment method often used by genuine support",
     "It is fine if the amount is small"
    ],
    "answer": 1,
    "explanation": "Electronic money can be spent as soon as the number is passed on, and it is hard to get back. A genuine company never asks for payment this way."
   },
   {
    "id": "BQ048",
    "lesson_id": "B10",
    "type": "multiple_choice",
    "question": "Which is a common feature of fake shopping sites?",
    "choices": [
     "You can choose from several payment methods",
     "Extremely discounted prices, with bank transfer to an account in an individual's name as the only payment method",
     "The operator's address and phone number are stated and can be confirmed as real",
     "Products are sold at around the usual market price"
    ],
    "answer": 1,
    "explanation": "Products that are far too cheap, unnatural wording, and a payee account in an individual's name are danger signs."
   },
   {
    "id": "BQ049",
    "lesson_id": "B10",
    "type": "multiple_choice",
    "question": "A fake tech support warning is shown in full screen and you cannot find the close button. Which operation is usually suggested for leaving full screen?",
    "choices": [
     "Hold down the Esc key",
     "Move the mouse quickly",
     "Call the number shown on the screen",
     "Press the Enter key repeatedly"
    ],
    "answer": 0,
    "explanation": "Holding down the Esc key often exits full screen. If that does not work, end the browser from Task Manager or restart the PC."
   },
   {
    "id": "BQ050",
    "lesson_id": "B10",
    "type": "multiple_choice",
    "question": "Where is it appropriate to turn for advice when you are in trouble with online fraud (in Japan)?",
    "choices": [
     "The phone number shown on the fake warning screen",
     "A business found on social media that says it can \"get your money back\"",
     "The Consumer Hotline (188) or IPA's Information Security Safety Consultation Service",
     "The reply address of the scam email"
    ],
    "answer": 2,
    "explanation": "Use public consultation services. Businesses that say they can \"get your money back\" are often scams aiming for a second round of damage."
   },
   {
    "id": "BQ051",
    "lesson_id": "B11",
    "type": "multiple_choice",
    "question": "What is the system that looks up an IP address from a domain name called?",
    "choices": [
     "HTTPS",
     "SNS",
     "VPN",
     "DNS"
    ],
    "answer": 3,
    "explanation": "DNS (Domain Name System) works like the internet's phone book."
   },
   {
    "id": "BQ052",
    "lesson_id": "B11",
    "type": "multiple_choice",
    "question": "In the URL \"https://www.example.co.jp.login-check.com/account\", which domain actually runs the site?",
    "choices": [
     "www.example.co.jp",
     "account",
     "example.co.jp",
     "login-check.com"
    ],
    "answer": 3,
    "explanation": "You judge a domain from its end. Even with \"www.example.co.jp\" at the front, the real domain is \"login-check.com\"."
   },
   {
    "id": "BQ053",
    "lesson_id": "B11",
    "type": "multiple_choice",
    "question": "In the URL \"https://www.example.co.jp/news/\", what does the \"https\" part represent?",
    "choices": [
     "The location of the page (path)",
     "The user name",
     "How to communicate (scheme)",
     "The domain name"
    ],
    "answer": 2,
    "explanation": "https indicates the communication method: \"communicate using encrypted HTTP\"."
   },
   {
    "id": "BQ054",
    "lesson_id": "B11",
    "type": "multiple_choice",
    "question": "If the genuine domain is \"example.com\", which of these is most likely a fake domain?",
    "choices": [
     "www.example.com",
     "examp1e.com",
     "shop.example.com",
     "support.example.com"
    ],
    "answer": 1,
    "explanation": "\"examp1e.com\" is a fake domain in which \"l\" (the letter L) has been replaced with \"1\" (the number one). Names with a subdomain in front of example.com are managed by the same organization."
   },
   {
    "id": "BQ055",
    "lesson_id": "B11",
    "type": "multiple_choice",
    "question": "Which is the correct description of an IP address?",
    "choices": [
     "A number that identifies a device on the internet (like an address)",
     "The password of a website",
     "Another name for an email address",
     "The name of a virus"
    ],
    "answer": 0,
    "explanation": "In IPv4 it is written as four numbers, such as \"203.0.113.10\"."
   },
   {
    "id": "BQ056",
    "lesson_id": "B12",
    "type": "multiple_choice",
    "question": "Which is correct about an attachment named \"invoice.pdf.exe\"?",
    "choices": [
     "It is an image file",
     "It is a PDF file, so it is safe to open",
     "It is actually an executable file (.exe) and may be malware",
     "It has two extensions, so it cannot be opened"
    ],
    "answer": 2,
    "explanation": "The last extension shows the real type. A double extension made to look like \".pdf\" is a typical malware trick."
   },
   {
    "id": "BQ057",
    "lesson_id": "B12",
    "type": "multiple_choice",
    "question": "You are sending one announcement email to 10 business partners. Where do you put the addresses so that they cannot see each other's email addresses?",
    "choices": [
     "To",
     "CC",
     "Subject",
     "BCC"
    ],
    "answer": 3,
    "explanation": "Addresses in To and CC are visible to every recipient. Addresses in BCC are not shown to the other recipients."
   },
   {
    "id": "BQ058",
    "lesson_id": "B12",
    "type": "multiple_choice",
    "question": "You open an attached Word document and an \"Enable Content\" button appears. What is the appropriate response?",
    "choices": [
     "Click it, check the content, and delete it if there is a problem",
     "Click it right away to see the content",
     "Forward it to someone else and have them open it",
     "If you do not recognize the sender or the content, close it without clicking, and if necessary confirm with the sender by another means"
    ],
    "answer": 3,
    "explanation": "Enabling it runs macros, which can infect you with malware (a technique used heavily by Emotet, among others)."
   },
   {
    "id": "BQ059",
    "lesson_id": "B12",
    "type": "multiple_choice",
    "question": "The sender's display name on an email is \"XX Bank\". Which is correct?",
    "choices": [
     "Only a bank can set that display name",
     "If the display name is a bank's name, it is always genuine",
     "If the display name is correct, the attachments are safe too",
     "The display name can be set freely, so it alone does not prove the email is genuine"
    ],
    "answer": 3,
    "explanation": "Anyone can set any display name. Do not casually open links or attachments in the message."
   },
   {
    "id": "BQ060",
    "lesson_id": "B12",
    "type": "multiple_choice",
    "question": "Which Windows setting helps you notice disguised file extensions?",
    "choices": [
     "Changing the desktop wallpaper",
     "Raising the screen resolution",
     "Emptying the Recycle Bin",
     "Turning on the setting that shows file name extensions"
    ],
    "answer": 3,
    "explanation": "If you show \"File name extensions\" from the View menu in File Explorer, you can see the real type, such as \".exe\"."
   },
   {
    "id": "BQ061",
    "lesson_id": "B13",
    "type": "multiple_choice",
    "question": "Which of these should you avoid entering into a generative AI service?",
    "choices": [
     "A request to summarize publicly available news",
     "Customers' names and addresses, or unpublished company information",
     "A question about a cooking recipe",
     "A question about the meaning of an English word"
    ],
    "answer": 1,
    "explanation": "What you enter may be stored or used to train the AI. Do not enter personal information or secrets."
   },
   {
    "id": "BQ062",
    "lesson_id": "B13",
    "type": "multiple_choice",
    "question": "Which is the right way to think about answers from generative AI?",
    "choices": [
     "AI answers are always correct, so you can use them as they are",
     "You can judge an answer to be correct if it is long",
     "You can judge an answer to be correct if it sounds confident",
     "They can contain plausible-sounding mistakes, so check important matters against another source"
    ],
    "answer": 3,
    "explanation": "Generative AI sometimes gives answers that differ from the facts but sound plausible (hallucinations). Check important matters on an official site or the like."
   },
   {
    "id": "BQ063",
    "lesson_id": "B13",
    "type": "multiple_choice",
    "question": "You get a call in a voice just like a family member's saying \"I caused an accident. Please transfer money right away.\" What is the right response?",
    "choices": [
     "Hang up, then call back on a number you already know to check",
     "Transfer the money right away, because the voice is theirs",
     "Call back on the number the caller gives you",
     "Tell the caller your account PIN"
    ],
    "answer": 0,
    "explanation": "AI can fake a voice so that it sounds real. Check by calling back on a number you already know, not one the caller gives you."
   },
   {
    "id": "BQ064",
    "lesson_id": "B14",
    "type": "multiple_choice",
    "question": "Which is the correct reason why passkeys resist phishing?",
    "choices": [
     "Because the password is very long",
     "Because a verification code arrives by SMS every time",
     "They are tied to the domain of the site where they were registered and cannot be used on a fake site",
     "Because the user answers a secret question"
    ],
    "answer": 2,
    "explanation": "A passkey only works on the domain of the site where it was registered. It cannot be used on a fake site that looks the same, so it cannot be tricked out of you."
   },
   {
    "id": "BQ065",
    "lesson_id": "B14",
    "type": "multiple_choice",
    "question": "Which is correct about verification codes sent by SMS?",
    "choices": [
     "A verification code can be used over and over again",
     "If you enter one on a fake site, the attacker can use it right away to get in",
     "It is fine to tell someone else your verification code",
     "If you use verification codes, you will never be a victim of phishing"
    ],
    "answer": 1,
    "explanation": "There is a method in which a code you are tricked into entering on a fake site is used on the real site at once (real-time phishing). Codes, too, must not be entered on fake sites."
   },
   {
    "id": "BQ066",
    "lesson_id": "B14",
    "type": "multiple_choice",
    "question": "When you register a passkey, what is stored by the site?",
    "choices": [
     "The private key",
     "An image of your fingerprint",
     "The PIN for your device's screen lock",
     "The public key"
    ],
    "answer": 3,
    "explanation": "Only the public key is stored by the site. The private key stays on the device, and information such as your fingerprint is not sent to the site either."
   }
  ],
  "intermediate": [
   {
    "id": "IQ001",
    "lesson_id": "I01",
    "type": "multiple_choice",
    "question": "Which port number is normally used for HTTPS?",
    "choices": [
     "22",
     "53",
     "80",
     "443"
    ],
    "answer": 3,
    "explanation": "HTTPS uses port 443, HTTP uses 80, SSH uses 22 and DNS uses 53."
   },
   {
    "id": "IQ002",
    "lesson_id": "I01",
    "type": "multiple_choice",
    "question": "Which is the correct difference between TCP and UDP?",
    "choices": [
     "TCP sets up a connection and delivers reliably, while UDP skips the checks and sends quickly",
     "UDP sets up a connection and delivers reliably, while TCP skips the checks and sends quickly",
     "TCP is encrypted and UDP is not",
     "TCP is for internal use and UDP is for the internet"
    ],
    "answer": 0,
    "explanation": "TCP sets up a connection with a three-way handshake and delivers reliably using retransmission and so on. UDP skips the checks, so it is fast and is used for video streaming, DNS and the like."
   },
   {
    "id": "IQ003",
    "lesson_id": "I02",
    "type": "multiple_choice",
    "question": "Which mechanism detects malicious traffic and notifies the administrator, but does not block it automatically?",
    "choices": [
     "IPS",
     "IDS",
     "WAF",
     "VPN"
    ],
    "answer": 1,
    "explanation": "An IDS (intrusion detection system) only detects and notifies. An IPS detects and also blocks."
   },
   {
    "id": "IQ004",
    "lesson_id": "I02",
    "type": "multiple_choice",
    "question": "Where is the most appropriate place to put a web server that is open to the outside?",
    "choices": [
     "Inside the internal LAN",
     "The DMZ",
     "The accounting department's network",
     "The administrator's personal PC"
    ],
    "answer": 1,
    "explanation": "Public servers are placed in the DMZ, which limits the effect on the internal LAN even if they are compromised."
   },
   {
    "id": "IQ005",
    "lesson_id": "I02",
    "type": "multiple_choice",
    "question": "Which mechanism inspects the content of traffic and blocks attacks on web applications such as SQL injection and XSS?",
    "choices": [
     "WAF",
     "NTP",
     "DHCP",
     "Proxy cache"
    ],
    "answer": 0,
    "explanation": "A WAF (web application firewall) inspects the content of HTTP traffic and blocks attacks on web applications."
   },
   {
    "id": "IQ006",
    "lesson_id": "I03",
    "type": "multiple_choice",
    "question": "Which is a typical symmetric-key algorithm?",
    "choices": [
     "RSA",
     "AES",
     "SHA-256",
     "Elliptic-curve cryptography"
    ],
    "answer": 1,
    "explanation": "AES is a symmetric-key cipher. RSA and elliptic-curve cryptography are public-key cryptography, and SHA-256 is a hash function."
   },
   {
    "id": "IQ007",
    "lesson_id": "I03",
    "type": "multiple_choice",
    "question": "When 10 people each communicate with one another individually using symmetric-key cryptography, how many keys are needed?",
    "choices": [
     "10",
     "20",
     "45",
     "100"
    ],
    "answer": 2,
    "explanation": "Symmetric-key cryptography needs n(n-1)/2 keys: 10 × 9 ÷ 2 = 45. Public-key cryptography would need 2n = 20."
   },
   {
    "id": "IQ008",
    "lesson_id": "I03",
    "type": "multiple_choice",
    "question": "A wants to send data with public-key cryptography so that only B can read it. What does A encrypt it with?",
    "choices": [
     "A's private key",
     "A's public key",
     "B's private key",
     "B's public key"
    ],
    "answer": 3,
    "explanation": "If the data is encrypted with the recipient B's public key, only B, who holds the matching private key, can decrypt it."
   },
   {
    "id": "IQ009",
    "lesson_id": "I04",
    "type": "multiple_choice",
    "question": "Which is a correct property of a hash function?",
    "choices": [
     "The original data can easily be recovered from the hash value",
     "The length of the hash value changes with the length of the input",
     "A small change in the original data changes the hash value greatly",
     "It cannot be calculated without a key"
    ],
    "answer": 2,
    "explanation": "A hash function is one-way (it cannot be reversed), its output has a fixed length, and a slight difference in the input changes the value greatly."
   },
   {
    "id": "IQ010",
    "lesson_id": "I04",
    "type": "multiple_choice",
    "question": "What is the main purpose of adding a salt before hashing a password for storage?",
    "choices": [
     "To allow the password to be decrypted later",
     "To give the same password different hash values, making analysis with precomputed tables (rainbow tables) difficult",
     "To make the hash value shorter",
     "To make the storing process faster"
    ],
    "answer": 1,
    "explanation": "With a salt, the same password gives a different hash value, so analysis using a table of hashes prepared in advance becomes difficult."
   },
   {
    "id": "IQ011",
    "lesson_id": "I05",
    "type": "multiple_choice",
    "question": "In a digital signature, which key does the sender use to create the signature?",
    "choices": [
     "The sender's private key",
     "The sender's public key",
     "The recipient's private key",
     "The recipient's public key"
    ],
    "answer": 0,
    "explanation": "The signature is created with the sender's private key, and the recipient verifies it with the sender's public key."
   },
   {
    "id": "IQ012",
    "lesson_id": "I05",
    "type": "multiple_choice",
    "question": "Which body issues digital certificates and vouches for the link between a public key and its owner?",
    "choices": [
     "ISP",
     "Certificate authority (CA)",
     "DNS server",
     "CSIRT"
    ],
    "answer": 1,
    "explanation": "A certificate authority (CA) issues digital certificates and vouches that a public key really belongs to its owner."
   },
   {
    "id": "IQ013",
    "lesson_id": "I06",
    "type": "multiple_choice",
    "question": "Which is the most appropriate fundamental defense against SQL injection?",
    "choices": [
     "Allowing more characters in input fields",
     "Building SQL with placeholders (parameterized queries)",
     "Showing detailed error messages",
     "Making the database password longer"
    ],
    "answer": 1,
    "explanation": "With placeholders, the input is no longer interpreted as SQL commands, so SQL injection is prevented at the root."
   },
   {
    "id": "IQ014",
    "lesson_id": "I06",
    "type": "multiple_choice",
    "question": "What is the basic defense against cross-site scripting (XSS)?",
    "choices": [
     "Escaping special characters on output",
     "Restarting the server",
     "Closing port 80",
     "Changing passwords regularly"
    ],
    "answer": 0,
    "explanation": "If special characters such as \"<\" and \">\" are escaped on output, text that was entered is no longer run as a script."
   },
   {
    "id": "IQ015",
    "lesson_id": "I06",
    "type": "multiple_choice",
    "question": "Which attack makes a logged-in user send a request for a money transfer or settings change they did not intend?",
    "choices": [
     "XSS",
     "CSRF",
     "Directory traversal",
     "DNS cache poisoning"
    ],
    "answer": 1,
    "explanation": "This is CSRF (cross-site request forgery). It is countered with one-time tokens and cookies with the SameSite attribute."
   },
   {
    "id": "IQ016",
    "lesson_id": "I07",
    "type": "multiple_choice",
    "question": "An email claiming to be from a business partner says \"Our bank account for payments has changed.\" What is the most appropriate response?",
    "choices": [
     "Transfer the money right away as the email says",
     "Reply to the email to confirm",
     "Confirm with the partner by another means, such as a phone number you already knew",
     "Forward it to your manager and transfer the money as it is"
    ],
    "answer": 2,
    "explanation": "This is a typical business email compromise (BEC) technique. A reply to the email may reach the attacker, so confirm through a different channel."
   },
   {
    "id": "IQ017",
    "lesson_id": "I07",
    "type": "multiple_choice",
    "question": "What do you call an attack that tampers with a website the targets visit often, so that visitors are infected with malware?",
    "choices": [
     "Watering hole attack",
     "Brute-force attack",
     "Man-in-the-middle attack",
     "Dictionary attack"
    ],
    "answer": 0,
    "explanation": "It is called a watering hole attack by analogy with lying in wait at a watering hole where prey gathers."
   },
   {
    "id": "IQ018",
    "lesson_id": "I08",
    "type": "multiple_choice",
    "question": "Which element of security does a DDoS attack mainly damage?",
    "choices": [
     "Confidentiality",
     "Integrity",
     "Availability",
     "Non-repudiation"
    ],
    "answer": 2,
    "explanation": "A DDoS attack stops a service and makes it unusable, so it damages availability."
   },
   {
    "id": "IQ019",
    "lesson_id": "I09",
    "type": "multiple_choice",
    "question": "Which is the correct description of the \"principle of least privilege\"?",
    "choices": [
     "Keep the number of people with privileges as small as possible",
     "Give only the minimum privileges needed for the job",
     "Have only one administrator",
     "Set up privileges in as few steps as possible"
    ],
    "answer": 1,
    "explanation": "The principle of least privilege is the idea of giving each user and program only the minimum privileges needed for its work."
   },
   {
    "id": "IQ020",
    "lesson_id": "I10",
    "type": "multiple_choice",
    "question": "Taking out cyber insurance to cover losses when damage occurs is which kind of risk treatment?",
    "choices": [
     "Risk reduction",
     "Risk avoidance",
     "Risk transfer",
     "Risk retention"
    ],
    "answer": 2,
    "explanation": "Moving the loss from a risk to another party, through insurance or outsourcing for example, is called risk transfer."
   },
   {
    "id": "IQ021",
    "lesson_id": "I11",
    "type": "multiple_choice",
    "question": "What should be done in advance so that logs from several servers can be compared in an investigation?",
    "choices": [
     "Synchronize the time on every server with NTP",
     "Set the log retention period to one day",
     "Store the logs only on the server itself",
     "Stop log output"
    ],
    "answer": 0,
    "explanation": "If the clocks differ between devices, the order of events cannot be traced correctly. Synchronize the time with NTP."
   },
   {
    "id": "IQ022",
    "lesson_id": "I12",
    "type": "multiple_choice",
    "question": "Which Japanese law prohibits logging in to a service with someone else's ID and password without their permission?",
    "choices": [
     "Copyright Act",
     "Act on Prohibition of Unauthorized Computer Access",
     "Radio Act",
     "Act on Specified Commercial Transactions"
    ],
    "answer": 1,
    "explanation": "It is prohibited by the Act on Prohibition of Unauthorized Computer Access. When you try out attack techniques for learning, limit it to your own environment or an authorized practice environment."
   },
   {
    "id": "IQ023",
    "lesson_id": "I01",
    "type": "multiple_choice",
    "question": "Which port number is normally used for SSH?",
    "choices": [
     "80",
     "25",
     "22",
     "443"
    ],
    "answer": 2,
    "explanation": "22 is SSH, 25 is SMTP (sending email), 80 is HTTP and 443 is HTTPS."
   },
   {
    "id": "IQ024",
    "lesson_id": "I01",
    "type": "multiple_choice",
    "question": "Which is the correct order of the packets exchanged in the TCP three-way handshake?",
    "choices": [
     "SYN → ACK → FIN",
     "FIN → ACK → SYN",
     "ACK → SYN → FIN",
     "SYN → SYN/ACK → ACK"
    ],
    "answer": 3,
    "explanation": "The connection is set up with three exchanges: a connection request (SYN), a reply plus a connection request (SYN/ACK), and a reply (ACK)."
   },
   {
    "id": "IQ025",
    "lesson_id": "I01",
    "type": "multiple_choice",
    "question": "Which port number is mainly used for DNS name resolution?",
    "choices": [
     "110",
     "53",
     "21",
     "3389"
    ],
    "answer": 1,
    "explanation": "DNS uses port 53 (mainly UDP, and TCP when the response is large, for example). 21 is FTP, 110 is POP3 and 3389 is Remote Desktop."
   },
   {
    "id": "IQ026",
    "lesson_id": "I01",
    "type": "multiple_choice",
    "question": "Which protocol suits communication that puts speed (real-time delivery) ahead of losing a little data, such as voice calls and live video?",
    "choices": [
     "TCP",
     "SMTP",
     "UDP",
     "FTP"
    ],
    "answer": 2,
    "explanation": "UDP skips checks such as retransmission, so it has little delay and suits highly real-time communication."
   },
   {
    "id": "IQ027",
    "lesson_id": "I02",
    "type": "multiple_choice",
    "question": "Which mechanism goes as far as blocking automatically when it detects malicious traffic?",
    "choices": [
     "IDS",
     "DNS",
     "IPS",
     "NTP"
    ],
    "answer": 2,
    "explanation": "An IDS detects and notifies. An IPS detects and also blocks."
   },
   {
    "id": "IQ028",
    "lesson_id": "I02",
    "type": "multiple_choice",
    "question": "Which is the correct basic function of a firewall?",
    "choices": [
     "Removing viruses from stored files",
     "Encrypting passwords for storage",
     "Allowing or denying traffic based on rules such as IP addresses and port numbers",
     "Making web pages load faster"
    ],
    "answer": 2,
    "explanation": "A firewall sorts out which traffic to let through according to the rules that have been set."
   },
   {
    "id": "IQ029",
    "lesson_id": "I02",
    "type": "multiple_choice",
    "question": "What do you call it when an IDS wrongly judges normal traffic to be an attack?",
    "choices": [
     "Fail-safe",
     "False negative (missed detection)",
     "Zero-day",
     "False positive (false alarm)"
    ],
    "answer": 3,
    "explanation": "With many false positives, alerts tend to be ignored. With many false negatives, attacks are missed. Balancing the two (tuning) is important."
   },
   {
    "id": "IQ030",
    "lesson_id": "I03",
    "type": "multiple_choice",
    "question": "Which is a typical public-key algorithm?",
    "choices": [
     "SHA-256",
     "AES",
     "DES",
     "RSA"
    ],
    "answer": 3,
    "explanation": "RSA is a public-key cryptosystem. AES and DES are symmetric-key ciphers, and SHA-256 is a hash function."
   },
   {
    "id": "IQ031",
    "lesson_id": "I03",
    "type": "multiple_choice",
    "question": "Which is the correct description of the hybrid encryption used in HTTPS (TLS) and elsewhere?",
    "choices": [
     "An authentication method that combines a password and a fingerprint",
     "The symmetric key is shared safely using public-key cryptography or key exchange, and the data itself is encrypted with fast symmetric-key cryptography",
     "Data is encrypted twice to double the strength",
     "A method that alternates encryption and hashing"
    ],
    "answer": 1,
    "explanation": "It combines the strength of public-key cryptography (\"keys can be shared safely\") with the strength of symmetric-key cryptography (\"processing is fast\")."
   },
   {
    "id": "IQ032",
    "lesson_id": "I03",
    "type": "multiple_choice",
    "question": "Which is the correct description of the \"key distribution problem\" in symmetric-key cryptography?",
    "choices": [
     "Encrypting always corrupts the data",
     "It is hard to hand the shared key to the other party safely",
     "The key is too long to calculate with",
     "The public key must not be shown to anyone"
    ],
    "answer": 1,
    "explanation": "If the shared key is stolen on the way, the ciphertext can be decrypted. This problem is solved with public-key cryptography and key exchange methods."
   },
   {
    "id": "IQ033",
    "lesson_id": "I04",
    "type": "multiple_choice",
    "question": "Which is the correct description of the \"one-way\" property of a hash function?",
    "choices": [
     "It is practically impossible to work out the original data from the hash value",
     "With the key, the original data can be recovered",
     "The hash value grows in proportion to the length of the input",
     "The same data gives a different hash value every time"
    ],
    "answer": 0,
    "explanation": "Unlike encryption, hashing is not meant to be reversed. The same input always gives the same value."
   },
   {
    "id": "IQ034",
    "lesson_id": "I04",
    "type": "multiple_choice",
    "question": "Which is an appropriate way to check that a downloaded file has not been tampered with?",
    "choices": [
     "Check that the file name is correct",
     "Compare the SHA-256 hash value published by the distributor with the hash value calculated from the file",
     "Open the file once",
     "Check that the file is at least 1 MB"
    ],
    "answer": 1,
    "explanation": "Even a one-bit change alters the hash value greatly, so it can be used to detect tampering."
   },
   {
    "id": "IQ035",
    "lesson_id": "I04",
    "type": "multiple_choice",
    "question": "Which is the most appropriate way for a web service to store passwords?",
    "choices": [
     "Hash them once with MD5",
     "Encrypt them with a symmetric key and store the key in the same database",
     "Add a salt and hash them with a deliberately slow password-hashing function such as bcrypt",
     "Store them in the database as plain text"
    ],
    "answer": 2,
    "explanation": "Password-hashing functions (bcrypt, scrypt, Argon2 and so on) are designed so that brute-force analysis takes a long time."
   },
   {
    "id": "IQ036",
    "lesson_id": "I04",
    "type": "multiple_choice",
    "question": "What do you call it when two different pieces of data give the same hash value?",
    "choices": [
     "Salt",
     "Collision",
     "Stretching",
     "One-wayness"
    ],
    "answer": 1,
    "explanation": "Ways of deliberately creating collisions have been found for MD5 and SHA-1, so they are not recommended for uses such as signatures."
   },
   {
    "id": "IQ037",
    "lesson_id": "I05",
    "type": "multiple_choice",
    "question": "Which key does the person who receives a digital signature use to verify it?",
    "choices": [
     "The sender's private key",
     "The sender's public key",
     "A shared key",
     "The recipient's private key"
    ],
    "answer": 1,
    "explanation": "The sender signs with their own private key, and the recipient verifies with the sender's public key."
   },
   {
    "id": "IQ038",
    "lesson_id": "I05",
    "type": "multiple_choice",
    "question": "Which of these can NOT be achieved by a digital signature alone?",
    "choices": [
     "Confirming the sender (preventing impersonation)",
     "Hiding the content of the data from third parties (confidentiality)",
     "Non-repudiation",
     "Detecting tampering"
    ],
    "answer": 1,
    "explanation": "A digital signature does not encrypt the content. Hiding the content needs encryption as well."
   },
   {
    "id": "IQ039",
    "lesson_id": "I05",
    "type": "multiple_choice",
    "question": "Which mechanism is used to check whether a digital certificate has been revoked?",
    "choices": [
     "DNS",
     "NAT",
     "CRL (certificate revocation list) and OCSP",
     "DHCP"
    ],
    "answer": 2,
    "explanation": "Certificates revoked because of a leaked private key, for example, can be checked with a CRL or OCSP."
   },
   {
    "id": "IQ040",
    "lesson_id": "I05",
    "type": "multiple_choice",
    "question": "How does a browser decide whether it can trust a website's server certificate?",
    "choices": [
     "By whether the server's IP address is in the same country",
     "By following the signatures on the certificate back to a root certificate authority registered in the OS or browser",
     "By comparing the site's design with the official one",
     "By the file size of the certificate"
    ],
    "answer": 1,
    "explanation": "It verifies by following the \"certificate chain\": root CA → intermediate CA → server certificate."
   },
   {
    "id": "IQ041",
    "lesson_id": "I06",
    "type": "multiple_choice",
    "question": "Which attack reads files that are not public by putting a string such as \"../../etc/passwd\" into a parameter that specifies a file name?",
    "choices": [
     "DDoS attack",
     "Directory traversal",
     "CSRF",
     "XSS"
    ],
    "answer": 1,
    "explanation": "The attack uses \"../\" to climb to parent directories. Defenses include not letting file names be specified directly, and normalizing and validating paths."
   },
   {
    "id": "IQ042",
    "lesson_id": "I06",
    "type": "multiple_choice",
    "question": "Which is an effective defense against CSRF?",
    "choices": [
     "Compressing images before showing them",
     "Including a token that third parties cannot guess in requests for important actions, and verifying it",
     "Converting all input to full-width characters",
     "Lowering the minimum password length"
    ],
    "answer": 1,
    "explanation": "The token confirms that the request came from the genuine screen. The SameSite attribute on cookies is also an effective defense."
   },
   {
    "id": "IQ043",
    "lesson_id": "I06",
    "type": "multiple_choice",
    "question": "Which is a typical kind of damage from XSS?",
    "choices": [
     "The network line is cut",
     "The server's CPU temperature rises",
     "The server's hard disk is physically destroyed",
     "A malicious script runs in the user's browser and cookies (session information) are stolen"
    ],
    "answer": 3,
    "explanation": "XSS is an attack that makes a script run in the user's browser. It is misused for impersonation, showing fake screens and so on."
   },
   {
    "id": "IQ044",
    "lesson_id": "I06",
    "type": "multiple_choice",
    "question": "Which string is often entered in an SQL injection attack to get around login authentication?",
    "choices": [
     "<script>alert(1)</script>",
     "../../etc/passwd",
     "https://example.com",
     "' OR '1'='1"
    ],
    "answer": 3,
    "explanation": "This string makes the condition in the SQL statement always true. With placeholders, the input is treated as a plain value. \"<script>alert(1)</script>\" is an example of XSS, and \"../../etc/passwd\" is an example of directory traversal."
   },
   {
    "id": "IQ045",
    "lesson_id": "I07",
    "type": "multiple_choice",
    "question": "What do you call the trick of watching from behind while someone types their password?",
    "choices": [
     "Phishing",
     "Shoulder surfing",
     "Smishing",
     "Brute-force attack"
    ],
    "answer": 1,
    "explanation": "It is named for looking over someone's shoulder. Privacy screen filters and paying attention to your surroundings are the defenses."
   },
   {
    "id": "IQ046",
    "lesson_id": "I07",
    "type": "multiple_choice",
    "question": "Someone claiming to be the system administrator phones and says \"Tell me your password so I can deal with a fault.\" What is the appropriate response?",
    "choices": [
     "Tell them half of it",
     "Send it by email later",
     "Tell no one your password, and call back on the genuine contact number to confirm",
     "Tell them right away because they seem to be in a hurry"
    ],
    "answer": 2,
    "explanation": "A genuine administrator does not normally ask users for their passwords. Pretending to have authority or urgency is typical of social engineering."
   },
   {
    "id": "IQ047",
    "lesson_id": "I07",
    "type": "multiple_choice",
    "question": "What do you call an attack that aims at a specific organization and sends malware in emails whose subject and content look related to its work?",
    "choices": [
     "DoS attack",
     "Credential stuffing attack",
     "Targeted attack (targeted email attack)",
     "Mass spam"
    ],
    "answer": 2,
    "explanation": "The emails are carefully made so that the recipient wants to open them, for example by posing as a business partner or a public body."
   },
   {
    "id": "IQ048",
    "lesson_id": "I07",
    "type": "multiple_choice",
    "question": "Which trick searches documents and notes thrown away as trash for passwords and internal information?",
    "choices": [
     "Zero-day attack",
     "Watering hole attack",
     "Dumpster diving (scavenging)",
     "Shoulder surfing"
    ],
    "answer": 2,
    "explanation": "Dispose of important documents with a shredder, and erase data completely from storage media before discarding them."
   },
   {
    "id": "IQ049",
    "lesson_id": "I08",
    "type": "multiple_choice",
    "question": "Which is the correct difference between a DoS attack and a DDoS attack?",
    "choices": [
     "A DDoS attack aims to steal information",
     "A DDoS attack is launched from many devices (such as a botnet) at the same time",
     "There is no difference between them",
     "A DoS attack always physically destroys the server"
    ],
    "answer": 1,
    "explanation": "The first D in DDoS stands for Distributed. Because there are many sources, simple blocking does not stop it easily."
   },
   {
    "id": "IQ050",
    "lesson_id": "I08",
    "type": "multiple_choice",
    "question": "What do you call a network of many devices that are infected with malware and made to join attacks all at once on an attacker's command?",
    "choices": [
     "Botnet",
     "DMZ",
     "Intranet",
     "VPN"
    ],
    "answer": 0,
    "explanation": "Infected devices (bots) are used for DDoS attacks and sending spam without their owners noticing."
   },
   {
    "id": "IQ051",
    "lesson_id": "I08",
    "type": "multiple_choice",
    "question": "What do you call the measure that restricts access when a large number of requests arrive from the same source in a short time?",
    "choices": [
     "Rate limiting",
     "Stretching",
     "Sandbox",
     "Digital signature"
    ],
    "answer": 0,
    "explanation": "It sets an upper limit on the number of requests in a given time and prevents the service stopping because of excessive access."
   },
   {
    "id": "IQ052",
    "lesson_id": "I08",
    "type": "multiple_choice",
    "question": "Which is an effective defense against a large-scale DDoS attack?",
    "choices": [
     "Making the server's password longer",
     "Using a CDN or a DDoS protection service to spread and absorb the attack traffic",
     "Encrypting stored data",
     "Replacing the hard disk with a larger one"
    ],
    "answer": 1,
    "explanation": "A large attack cannot be absorbed by your own line alone, so it is absorbed by the service of a provider with a high-capacity network."
   },
   {
    "id": "IQ053",
    "lesson_id": "I08",
    "type": "multiple_choice",
    "question": "Which is an appropriate measure to stop IoT devices such as security cameras and routers being misused for DDoS attacks?",
    "choices": [
     "Change the default password and keep the firmware up to date",
     "Move them to a different place",
     "Leave the power on all the time",
     "Use them with the default password"
    ],
    "answer": 0,
    "explanation": "Malware that spreads by targeting IoT devices still using their default passwords (such as Mirai) has been used in large-scale DDoS attacks."
   },
   {
    "id": "IQ054",
    "lesson_id": "I09",
    "type": "multiple_choice",
    "question": "Which is the correct pair of descriptions for \"authentication\" and \"authorization\"?",
    "choices": [
     "Authentication = giving privileges, authorization = confirming identity",
     "Both mean recording logs",
     "Authentication = confirming who someone is, authorization = deciding what that person is allowed to do",
     "Both mean encrypting communication"
    ],
    "answer": 2,
    "explanation": "Confirming who you are at login is authentication. Deciding after login that \"this person may view this file\" is authorization."
   },
   {
    "id": "IQ055",
    "lesson_id": "I09",
    "type": "multiple_choice",
    "question": "Which is an appropriate example of separation of duties?",
    "choices": [
     "Sharing a password within a department",
     "One person handling everything from request to approval and payment",
     "Giving everyone administrator privileges",
     "Having different people request and approve a payment"
    ],
    "answer": 3,
    "explanation": "Dividing work among several people who check each other prevents fraud and mistakes."
   },
   {
    "id": "IQ056",
    "lesson_id": "I09",
    "type": "multiple_choice",
    "question": "Which is the appropriate way to handle the account of someone who has left the organization?",
    "choices": [
     "Disable (delete) it promptly after they leave",
     "Leave it as it is for a year",
     "Raise its privileges to administrator",
     "Share the password so that their successor can use it"
    ],
    "answer": 0,
    "explanation": "Unneeded accounts that are left in place become an entry point for unauthorized access."
   },
   {
    "id": "IQ057",
    "lesson_id": "I09",
    "type": "multiple_choice",
    "question": "What is the main reason it is better not to use an administrator account for everyday work?",
    "choices": [
     "Because the damage is greater if you are infected with malware or make a mistake",
     "Because administrator accounts cannot connect to the internet",
     "Because administrator accounts have no password",
     "Because administrator accounts run slowly"
    ],
    "answer": 0,
    "explanation": "Using a standard account day to day and administrator privileges only when needed is how the principle of least privilege is applied."
   },
   {
    "id": "IQ058",
    "lesson_id": "I09",
    "type": "multiple_choice",
    "question": "What is the purpose of reviewing accounts and privileges regularly?",
    "choices": [
     "To measure the speed of the network",
     "To free up disk space",
     "To make PCs run faster",
     "To check that no unneeded accounts or excessive privileges remain"
    ],
    "answer": 3,
    "explanation": "Privileges that are no longer needed can remain after transfers and departures. They need reviewing regularly."
   },
   {
    "id": "IQ059",
    "lesson_id": "I10",
    "type": "multiple_choice",
    "question": "Which treatment removes a risk by stopping the very activity that causes it?",
    "choices": [
     "Risk retention",
     "Risk reduction",
     "Risk avoidance",
     "Risk transfer"
    ],
    "answer": 2,
    "explanation": "For example, shutting down a service that handles personal information altogether is risk avoidance."
   },
   {
    "id": "IQ060",
    "lesson_id": "I10",
    "type": "multiple_choice",
    "question": "Which treatment makes the likelihood or impact of a risk smaller by applying controls, such as installing antivirus software?",
    "choices": [
     "Risk avoidance",
     "Risk reduction",
     "Risk transfer",
     "Risk retention"
    ],
    "answer": 1,
    "explanation": "This is the most common risk treatment. It includes technical controls, education and so on."
   },
   {
    "id": "IQ061",
    "lesson_id": "I10",
    "type": "multiple_choice",
    "question": "Which treatment accepts a risk without any particular controls, because the impact is small and the controls would cost more?",
    "choices": [
     "Risk reduction",
     "Risk retention (risk acceptance)",
     "Risk avoidance",
     "Risk transfer"
    ],
    "answer": 1,
    "explanation": "Even when the decision is to accept a risk, it is important to recognize and record that the risk exists."
   },
   {
    "id": "IQ062",
    "lesson_id": "I10",
    "type": "multiple_choice",
    "question": "Which is the international standard for the ISMS (information security management system)?",
    "choices": [
     "ISO/IEC 27001",
     "ISO 9001",
     "IEEE 802.11",
     "ISO 14001"
    ],
    "answer": 0,
    "explanation": "ISO 9001 is the management system standard for quality and ISO 14001 for the environment. IEEE 802.11 is the wireless LAN standard."
   },
   {
    "id": "IQ063",
    "lesson_id": "I10",
    "type": "multiple_choice",
    "question": "Which cycle is used in an ISMS to keep improving management continuously?",
    "choices": [
     "Cyber kill chain",
     "3-2-1 rule",
     "Three-way handshake",
     "PDCA cycle (Plan, Do, Check, Act)"
    ],
    "answer": 3,
    "explanation": "Plan → Do → Check → Act is repeated."
   },
   {
    "id": "IQ064",
    "lesson_id": "I10",
    "type": "multiple_choice",
    "question": "Which two factors are usually combined when assessing the size of a risk?",
    "choices": [
     "Number of employees and sales",
     "The likelihood (frequency) of it happening and the size of the impact if it does",
     "Password length and character types",
     "Number of servers and line speed"
    ],
    "answer": 1,
    "explanation": "The size of a risk is assessed by, for example, multiplying likelihood by impact, and this decides the priority of treatment."
   },
   {
    "id": "IQ065",
    "lesson_id": "I11",
    "type": "multiple_choice",
    "question": "Several hundred failed logins to the same account were recorded in a short time. Which attack is suspected?",
    "choices": [
     "Watering hole attack",
     "Brute-force attack",
     "Supply chain attack",
     "CSRF"
    ],
    "answer": 1,
    "explanation": "These are traces of an attack that tries one password after another. If the logs are monitored, it can be noticed early."
   },
   {
    "id": "IQ066",
    "lesson_id": "I11",
    "type": "multiple_choice",
    "question": "Which is an appropriate way to manage logs?",
    "choices": [
     "Collect them in a separate place where they are hard to tamper with, and keep them for a set period",
     "Store them in a shared folder that anyone can edit",
     "Delete all of them every day to save space",
     "Start recording only when a failure occurs"
    ],
    "answer": 0,
    "explanation": "An attacker who has got in will try to delete logs to erase their traces. Forwarding logs to another server and restricting access rights are effective."
   },
   {
    "id": "IQ067",
    "lesson_id": "I11",
    "type": "multiple_choice",
    "question": "Which is an effective defense against brute-force attacks?",
    "choices": [
     "Making passwords shorter",
     "Not recording logs",
     "Showing in the error message exactly which part of the password is wrong",
     "Locking the account temporarily after a set number of failed logins"
    ],
    "answer": 3,
    "explanation": "Limiting the number of attempts makes brute force impractical. Introducing multi-factor authentication is also effective."
   },
   {
    "id": "IQ068",
    "lesson_id": "I11",
    "type": "multiple_choice",
    "question": "What do you call an attack that tries one commonly used password (for example Password1) against many accounts, a little at a time?",
    "choices": [
     "Brute-force attack",
     "Password spraying attack",
     "DoS attack",
     "Zero-day attack"
    ],
    "answer": 1,
    "explanation": "Because there are few failures per account, this attack does not easily trigger account lockout. Logs need to be monitored across the whole organization."
   },
   {
    "id": "IQ069",
    "lesson_id": "I11",
    "type": "multiple_choice",
    "question": "What is the main purpose of checking and monitoring logs regularly?",
    "choices": [
     "To increase the number of software licenses",
     "To find anomalies early and to be able to investigate the cause when an incident happens",
     "To save on the PC's electricity bill",
     "To speed up the network"
    ],
    "answer": 1,
    "explanation": "Logs are a record of \"who did what and when\". They help with both detection and investigation afterwards."
   },
   {
    "id": "IQ070",
    "lesson_id": "I12",
    "type": "multiple_choice",
    "question": "Which is correct about telling a third party someone else's ID and password without that person's permission (in Japan)?",
    "choices": [
     "It violates the Copyright Act",
     "There is no legal problem",
     "It is regulated only by the Act on the Protection of Personal Information",
     "It is prohibited by the Act on Prohibition of Unauthorized Computer Access"
    ],
    "answer": 3,
    "explanation": "The Act on Prohibition of Unauthorized Computer Access prohibits not only unauthorized logins but also improperly obtaining, providing and storing other people's IDs and passwords."
   },
   {
    "id": "IQ071",
    "lesson_id": "I12",
    "type": "multiple_choice",
    "question": "Which Japanese law contains the provision that punishes creating or providing a computer virus without a legitimate reason (the so-called virus creation offense)?",
    "choices": [
     "Telecommunications Business Act",
     "Act on Prohibition of Unauthorized Computer Access",
     "Act on the Protection of Personal Information",
     "Penal Code"
    ],
    "answer": 3,
    "explanation": "It is set out in the Penal Code as \"crimes related to electromagnetic records of unauthorized commands\"."
   },
   {
    "id": "IQ072",
    "lesson_id": "I12",
    "type": "multiple_choice",
    "question": "Which of these is \"personal information\" under Japan's Act on the Protection of Personal Information?",
    "choices": [
     "Information that can identify a specific living individual (such as a name and date of birth)",
     "Weather forecast information",
     "Publicly available share prices",
     "A company's sales data"
    ],
    "answer": 0,
    "explanation": "Information that can identify a specific individual, such as a name or a photo of a face, is personal information."
   },
   {
    "id": "IQ073",
    "lesson_id": "I12",
    "type": "multiple_choice",
    "question": "Which Japanese law sets out the basic principles of national cybersecurity and the responsibilities of the national and local governments and others?",
    "choices": [
     "Copyright Act",
     "Act on Prohibition of Unauthorized Computer Access",
     "Act on Electronic Signatures and Certification Business",
     "Basic Act on Cybersecurity"
    ],
    "answer": 3,
    "explanation": "This law is the foundation of the national cybersecurity strategy."
   },
   {
    "id": "IQ074",
    "lesson_id": "I12",
    "type": "multiple_choice",
    "question": "Which way of practicing security techniques is legally unproblematic?",
    "choices": [
     "Sending attack code to a public website without permission to see what happens",
     "Trying attacks on an acquaintance's website without permission",
     "Practicing in a CTF or in a practice environment you set up yourself",
     "Trying to log in to your school's server without permission"
    ],
    "answer": 2,
    "explanation": "Attacking a system without permission can be a crime even if the purpose is practice. Always practice in an authorized environment."
   },
   {
    "id": "IQ075",
    "lesson_id": "I12",
    "type": "multiple_choice",
    "question": "In Japan, when a leak of personal data occurs that is highly likely to harm individuals' rights and interests (such as a leak of sensitive personal information, or a leak affecting more than 1,000 people), what is a business required to do?",
    "choices": [
     "Place an advertisement in a newspaper",
     "Only report it to the police",
     "Report to the Personal Information Protection Commission and notify the individuals concerned",
     "Nothing in particular"
    ],
    "answer": 2,
    "explanation": "The amended Act on the Protection of Personal Information, in force since April 2022, made reporting and notification of individuals mandatory for certain leaks."
   },
   {
    "id": "IQ076",
    "lesson_id": "I13",
    "type": "multiple_choice",
    "question": "Which mechanism compares the IP address of the server that sent an email with information registered in the domain's DNS?",
    "choices": [
     "SPF",
     "DKIM",
     "S/MIME",
     "POP3"
    ],
    "answer": 0,
    "explanation": "With SPF, the IP addresses of the servers allowed to send mail for the domain are registered in DNS, and the receiver compares against them."
   },
   {
    "id": "IQ077",
    "lesson_id": "I13",
    "type": "multiple_choice",
    "question": "In which mechanism does the sending server add a digital signature to an email, which the receiver verifies with a public key published in DNS?",
    "choices": [
     "SPF",
     "NTP",
     "DKIM",
     "DHCP"
    ],
    "answer": 2,
    "explanation": "Because DKIM uses a digital signature, it confirms not only that the mail came from a legitimate server but also that it was not altered on the way."
   },
   {
    "id": "IQ078",
    "lesson_id": "I13",
    "type": "multiple_choice",
    "question": "Which is the correct role of DMARC?",
    "choices": [
     "Encrypting the body of an email",
     "Checking that the authenticated domain matches the domain in the From address, and declaring how failing mail should be handled",
     "Removing viruses from attachments",
     "Speeding up email delivery"
    ],
    "answer": 1,
    "explanation": "DMARC checks the SPF and DKIM results against the From domain, and lets the domain owner declare how failures are handled (none, quarantine or reject)."
   },
   {
    "id": "IQ079",
    "lesson_id": "I14",
    "type": "multiple_choice",
    "question": "Which wireless LAN encryption method should not be used because it can be cracked in a short time?",
    "choices": [
     "WPA3",
     "WPA2 (AES)",
     "WPA3-Enterprise",
     "WEP"
    ],
    "answer": 3,
    "explanation": "WEP has design flaws and can be cracked in a short time. Use WPA2 (AES) or better, and WPA3 if you can."
   },
   {
    "id": "IQ080",
    "lesson_id": "I14",
    "type": "multiple_choice",
    "question": "Which is a correct advantage of SAE, used in WPA3-Personal?",
    "choices": [
     "It is hard to brute-force the password offline from captured data",
     "You no longer need to set a password",
     "The signal reaches further",
     "The speed always doubles"
    ],
    "answer": 0,
    "explanation": "With WPA2-Personal, the password may be cracked offline from a captured connection exchange. SAE makes this difficult."
   },
   {
    "id": "IQ081",
    "lesson_id": "I14",
    "type": "multiple_choice",
    "question": "For an organization's wireless LAN, which method can authenticate each user, so that no shared password has to be changed when someone leaves?",
    "choices": [
     "WEP",
     "The WPS PIN method",
     "The enterprise method (IEEE 802.1X)",
     "An open network with no encryption"
    ],
    "answer": 2,
    "explanation": "IEEE 802.1X authenticates each user through an authentication server. When someone leaves, you only need to disable their account."
   }
  ],
  "advanced": [
   {
    "id": "AQ001",
    "lesson_id": "A01",
    "type": "multiple_choice",
    "question": "Which risk came first in the OWASP Top 10 (2021 edition)?",
    "choices": [
     "Injection",
     "Broken access control",
     "Cross-site scripting",
     "Security misconfiguration"
    ],
    "answer": 1,
    "explanation": "In the 2021 edition, \"broken access control\" came first. Injection was third, and XSS was merged into injection."
   },
   {
    "id": "AQ002",
    "lesson_id": "A01",
    "type": "multiple_choice",
    "question": "Just by rewriting \"/orders/1001\" in the URL to \"/orders/1002\", someone else's order information can be seen. Which category is this problem closest to?",
    "choices": [
     "Cryptographic failures",
     "Broken access control",
     "SSRF",
     "Security logging and monitoring failures"
    ],
    "answer": 1,
    "explanation": "The server does not check whether the logged-in user is allowed to access that data, so this is broken access control (IDOR)."
   },
   {
    "id": "AQ003",
    "lesson_id": "A02",
    "type": "multiple_choice",
    "question": "Which pair gives the threat that the \"E\" in STRIDE stands for and the control that mainly addresses it?",
    "choices": [
     "Encryption ― key management",
     "Elevation of privilege ― authorization",
     "Eavesdropping ― encryption",
     "Exploit ― patching"
    ],
    "answer": 1,
    "explanation": "The E in STRIDE is elevation of privilege, which is countered by authorization (proper access control)."
   },
   {
    "id": "AQ004",
    "lesson_id": "A02",
    "type": "multiple_choice",
    "question": "Which is the most appropriate control against the \"R (Repudiation)\" in STRIDE?",
    "choices": [
     "Encrypting communication",
     "Load balancing",
     "Recording operation logs in a form that cannot be altered, and digital signatures",
     "Escaping input values"
    ],
    "answer": 2,
    "explanation": "Against someone denying \"I did not do it\", a trail of evidence from trustworthy logs and digital signatures is effective."
   },
   {
    "id": "AQ005",
    "lesson_id": "A03",
    "type": "multiple_choice",
    "question": "Which is the correct order of the incident response flow set out in NIST SP 800-61 Rev. 2?",
    "choices": [
     "Detection and analysis → preparation → post-incident activity → containment, eradication and recovery",
     "Preparation → detection and analysis → containment, eradication and recovery → post-incident activity",
     "Containment → preparation → detection → post-incident activity",
     "Post-incident activity → preparation → detection and analysis → recovery"
    ],
    "answer": 1,
    "explanation": "The order is preparation, detection and analysis, containment, eradication and recovery, and post-incident activity (applying lessons learned). The lessons from post-incident activity feed into the next round of preparation. Note that Rev. 3, published in April 2025, was restructured around the functions of NIST CSF 2.0 (such as Detect, Respond and Recover)."
   },
   {
    "id": "AQ006",
    "lesson_id": "A03",
    "type": "multiple_choice",
    "question": "From a forensics point of view, which is the most appropriate first response to a device suspected of malware infection?",
    "choices": [
     "Turn off the power at once and reinstall the OS",
     "Disconnect it from the network and, if possible, preserve volatile information such as memory before investigating",
     "Keep using it as it is and see what happens",
     "Delete all infected files and then report"
    ],
    "answer": 1,
    "explanation": "The device is disconnected from the network to stop the spread, but turning off the power erases the evidence in memory, so the most volatile information is preserved first."
   },
   {
    "id": "AQ007",
    "lesson_id": "A04",
    "type": "multiple_choice",
    "question": "Which is the correct idea behind zero trust?",
    "choices": [
     "Access from the internal network is trusted unconditionally",
     "Installing one firewall is enough",
     "Every access is verified every time, wherever it comes from, and allowed with the minimum privileges",
     "Once connected to the VPN, a user can access every internal system"
    ],
    "answer": 2,
    "explanation": "Zero trust is the idea of \"never trust, always verify\". Each access is verified whether it comes from inside or outside."
   },
   {
    "id": "AQ008",
    "lesson_id": "A05",
    "type": "multiple_choice",
    "question": "Which system collects logs from many kinds of devices, correlates them, and detects signs of attack?",
    "choices": [
     "SIEM",
     "SBOM",
     "CVSS",
     "DMZ"
    ],
    "answer": 0,
    "explanation": "A SIEM (security information and event management) system collects and correlates logs to detect threats."
   },
   {
    "id": "AQ009",
    "lesson_id": "A05",
    "type": "multiple_choice",
    "question": "Which knowledge base organizes attackers' tactics and techniques on the basis of real attack cases?",
    "choices": [
     "OWASP Top 10",
     "MITRE ATT&CK",
     "ISO/IEC 27001",
     "CVSS"
    ],
    "answer": 1,
    "explanation": "MITRE ATT&CK organizes attackers' tactics and techniques, and is used to evaluate detection and defenses."
   },
   {
    "id": "AQ010",
    "lesson_id": "A06",
    "type": "multiple_choice",
    "question": "What can be said when forward secrecy (PFS) is in place?",
    "choices": [
     "Even if the server's private key leaks later, communications recorded in the past cannot be decrypted",
     "The communication speed doubles",
     "Certificates are no longer needed",
     "Hash functions are no longer needed"
    ],
    "answer": 0,
    "explanation": "A throwaway key is created for each session with (EC)DHE or similar, so past communications stay protected even if the long-term private key leaks."
   },
   {
    "id": "AQ011",
    "lesson_id": "A06",
    "type": "multiple_choice",
    "question": "Which mechanism makes the browser remember \"always connect to this site over HTTPS\" and prevents downgrades to HTTP?",
    "choices": [
     "CSP",
     "HSTS",
     "CORS",
     "SPF"
    ],
    "answer": 1,
    "explanation": "HSTS (HTTP Strict Transport Security) forces connections to use HTTPS and prevents downgrade attacks."
   },
   {
    "id": "AQ012",
    "lesson_id": "A07",
    "type": "multiple_choice",
    "question": "In the cloud shared responsibility model, which of these is the customer's responsibility in every model (IaaS, PaaS and SaaS)?",
    "choices": [
     "Physical guarding of the data center",
     "Updating the hypervisor",
     "Managing the stored data and the accounts (access rights)",
     "Dealing with network equipment failures"
    ],
    "answer": 2,
    "explanation": "The physical infrastructure is the provider's responsibility, but managing data, accounts and access rights is the customer's responsibility in every model."
   },
   {
    "id": "AQ013",
    "lesson_id": "A08",
    "type": "multiple_choice",
    "question": "Which is the most appropriate way to generate a password reset token in Python?",
    "choices": [
     "Use random.randint()",
     "Use the value of time.time() as it is",
     "Use secrets.token_urlsafe()",
     "Reverse the user name"
    ],
    "answer": 2,
    "explanation": "The random module produces predictable pseudo-random numbers and is not suitable for security purposes. Use the secrets module."
   },
   {
    "id": "AQ014",
    "lesson_id": "A08",
    "type": "multiple_choice",
    "question": "When running an OS command in Python with a file name received from outside, which way of writing it is the safer?",
    "choices": [
     "subprocess.run(\"ls \" + filename, shell=True)",
     "os.system(\"ls \" + filename)",
     "subprocess.run([\"ls\", filename])",
     "eval(\"ls \" + filename)"
    ],
    "answer": 2,
    "explanation": "If the arguments are passed as a list and shell=True is not used, the input is not interpreted by the shell, which helps prevent OS command injection."
   },
   {
    "id": "AQ015",
    "lesson_id": "A09",
    "type": "multiple_choice",
    "question": "Which is the correct pair of descriptions for CVE and CVSS?",
    "choices": [
     "CVE = severity rating standard, CVSS = vulnerability identifier",
     "CVE = vulnerability identifier, CVSS = severity rating standard",
     "CVE = cipher, CVSS = log format",
     "CVE = a vulnerability site in Japan, CVSS = an international standard"
    ],
    "answer": 1,
    "explanation": "CVE is a common identifier for each vulnerability, and CVSS is a standard that rates severity from 0.0 to 10.0."
   },
   {
    "id": "AQ016",
    "lesson_id": "A09",
    "type": "multiple_choice",
    "question": "When a new serious vulnerability is announced, which of these helps you find out quickly whether your own product is affected?",
    "choices": [
     "SBOM (software bill of materials)",
     "The staff list",
     "The network bandwidth graph",
     "The servers' power schedule"
    ],
    "answer": 0,
    "explanation": "If an SBOM tells you which libraries and versions you use, you can check at once whether you are using the vulnerable component."
   },
   {
    "id": "AQ017",
    "lesson_id": "A10",
    "type": "multiple_choice",
    "question": "What is the ransomware technique called in which the attackers not only encrypt data but also threaten to publish data they stole beforehand, to force payment?",
    "choices": [
     "Double extortion",
     "Watering hole attack",
     "Cryptojacking",
     "Drive-by download"
    ],
    "answer": 0,
    "explanation": "It is called \"double extortion\" because the threat has two parts: encryption and publication of information."
   },
   {
    "id": "AQ018",
    "lesson_id": "A10",
    "type": "multiple_choice",
    "question": "Which technique publishes a malicious package with a name similar to a popular one, so that it is installed through a typing mistake?",
    "choices": [
     "Typosquatting",
     "Phishing",
     "Sniffing",
     "Port scanning"
    ],
    "answer": 0,
    "explanation": "It is called typosquatting because it targets typos (typing mistakes). Check the package name and the publisher carefully."
   },
   {
    "id": "AQ019",
    "lesson_id": "A01",
    "type": "multiple_choice",
    "question": "Which attack abuses a feature that sends requests from the server to a URL specified by the user, to reach the internal network or a cloud metadata service?",
    "choices": [
     "SSRF",
     "XSS",
     "CSRF",
     "Clickjacking"
    ],
    "answer": 0,
    "explanation": "SSRF (server-side request forgery) uses the server as a stepping stone to reach internal resources. It is countered by, for example, an allowlist of destinations."
   },
   {
    "id": "AQ020",
    "lesson_id": "A01",
    "type": "multiple_choice",
    "question": "Which is the most appropriate way to address \"insecure design\" in the OWASP Top 10?",
    "choices": [
     "Only installing a WAF after release",
     "Increasing the number of characters in passwords",
     "Showing detailed error messages",
     "Carrying out threat modeling at the design stage and building in security requirements"
    ],
    "answer": 3,
    "explanation": "A flaw in the design cannot be prevented even by a perfect implementation. It has to be addressed at the design stage (shift left)."
   },
   {
    "id": "AQ021",
    "lesson_id": "A01",
    "type": "multiple_choice",
    "question": "Which is the most appropriate implementation for preventing broken access control?",
    "choices": [
     "Relying only on making IDs long numbers that are hard to guess",
     "Verifying on the server, for each request, that the user has rights to the data in question",
     "Checking rights with JavaScript in the browser",
     "Preventing the action by not showing the button on screen"
    ],
    "answer": 1,
    "explanation": "The user can alter what is shown on screen and what runs in the browser. Rights must always be checked on the server."
   },
   {
    "id": "AQ022",
    "lesson_id": "A01",
    "type": "multiple_choice",
    "question": "In production, a stack trace and the database structure are shown on screen when an error occurs. Which category is closest?",
    "choices": [
     "Security misconfiguration",
     "Cryptographic failures",
     "Software supply chain problems",
     "SSRF"
    ],
    "answer": 0,
    "explanation": "Detailed debugging output gives attackers clues. In production, show only a general error message and record the details in the logs."
   },
   {
    "id": "AQ023",
    "lesson_id": "A02",
    "type": "multiple_choice",
    "question": "Which pair gives the threat that the \"S\" in STRIDE stands for and the control that mainly addresses it?",
    "choices": [
     "Spoofing ― encryption",
     "Sniffing ― availability",
     "SQL injection ― input validation",
     "Spoofing ― authentication"
    ],
    "answer": 3,
    "explanation": "The S in STRIDE is spoofing: the threat of pretending to be another person or system. It is countered by authentication."
   },
   {
    "id": "AQ024",
    "lesson_id": "A02",
    "type": "multiple_choice",
    "question": "Which security property does the \"T (Tampering)\" in STRIDE mainly violate?",
    "choices": [
     "Non-repudiation",
     "Availability",
     "Confidentiality",
     "Integrity"
    ],
    "answer": 3,
    "explanation": "Tampering with data or code damages integrity. It is countered with hashes, signatures and access control."
   },
   {
    "id": "AQ025",
    "lesson_id": "A02",
    "type": "multiple_choice",
    "question": "Which security property corresponds to the \"D (Denial of service)\" in STRIDE?",
    "choices": [
     "Availability",
     "Authentication",
     "Authorization",
     "Integrity"
    ],
    "answer": 0,
    "explanation": "Denial of service is a threat to availability. It is countered with redundancy, rate limiting and so on."
   },
   {
    "id": "AQ026",
    "lesson_id": "A02",
    "type": "multiple_choice",
    "question": "What is the purpose of making \"trust boundaries\" clear in threat modeling?",
    "choices": [
     "To identify where data passes between areas with different levels of trust, and to judge whether validation or authentication is needed",
     "To count the lines of source code",
     "To measure the speed of the network",
     "To record developers' working hours"
    ],
    "answer": 0,
    "explanation": "Places where data crosses a trust boundary, such as between the internet and a server, are easy to attack, so input validation and authentication matter there."
   },
   {
    "id": "AQ027",
    "lesson_id": "A03",
    "type": "multiple_choice",
    "question": "Which is the best description of the role of a CSIRT?",
    "choices": [
     "The department that audits the company's accounts",
     "The department in charge of selling products",
     "The team that receives, handles and coordinates security incidents within the organization",
     "The team in charge of designing the website"
    ],
    "answer": 2,
    "explanation": "The CSIRT is the point of contact for incident response and also handles cooperation inside and outside the organization (with JPCERT/CC, for example)."
   },
   {
    "id": "AQ028",
    "lesson_id": "A03",
    "type": "multiple_choice",
    "question": "Which is an appropriate example of \"containment\" in incident response?",
    "choices": [
     "Applying for a budget for a new security product",
     "Holding annual training for employees",
     "Writing a report afterwards",
     "Isolating infected devices from the network and disabling compromised accounts"
    ],
    "answer": 3,
    "explanation": "Containment is the response that stops the damage spreading."
   },
   {
    "id": "AQ029",
    "lesson_id": "A03",
    "type": "multiple_choice",
    "question": "In a forensic investigation, what is often used to show that an acquired disk image has not changed since it was acquired?",
    "choices": [
     "The name of the file's author",
     "The capacity of the disk",
     "Only a screenshot of the screen",
     "Recording and comparing hash values"
    ],
    "answer": 3,
    "explanation": "If you record the hash value at acquisition and it matches when recalculated later, you can show the image has not been altered."
   },
   {
    "id": "AQ030",
    "lesson_id": "A03",
    "type": "multiple_choice",
    "question": "What is the purpose of recording the \"chain of custody\" when preserving evidence?",
    "choices": [
     "To delete the evidence quickly",
     "To record who handled the evidence, when and how, and so show that the evidence is reliable",
     "To contact the attacker",
     "To calculate the cost of the investigation"
    ],
    "answer": 1,
    "explanation": "If the record of handling is broken, it can no longer be shown that the evidence was not altered, and its value as legal evidence may be lost."
   },
   {
    "id": "AQ031",
    "lesson_id": "A03",
    "type": "multiple_choice",
    "question": "Which is the most appropriate thing to do in the \"post-incident activity (using lessons learned)\" stage of incident response?",
    "choices": [
     "Go back to normal work without doing anything",
     "Make punishing the people who responded the only aim",
     "Erase all the related logs",
     "Look back on the cause and the response, and turn them into measures to prevent recurrence and improvements to the response procedure"
    ],
    "answer": 3,
    "explanation": "A review that focuses on improving the system, not on assigning blame, is what matters."
   },
   {
    "id": "AQ032",
    "lesson_id": "A04",
    "type": "multiple_choice",
    "question": "Which is the correct idea behind defense in depth?",
    "choices": [
     "Introduce only the single strongest control",
     "Line up many units of the same product",
     "Layer several different controls so that if one is breached, the others can still stop the attack",
     "Strengthen only the perimeter firewall"
    ],
    "answer": 2,
    "explanation": "Controls are layered at different levels, such as the entrance, the inside, the exit, the endpoints and the data."
   },
   {
    "id": "AQ033",
    "lesson_id": "A04",
    "type": "multiple_choice",
    "question": "Which technique divides the network into small sections and limits traffic between them to the minimum necessary, to prevent lateral movement after an intrusion?",
    "choices": [
     "Caching",
     "Load balancing",
     "NAT",
     "Micro-segmentation"
    ],
    "answer": 3,
    "explanation": "Even if an attacker gets in, the damage can be confined to one part, so it is one of the typical ways of implementing zero trust."
   },
   {
    "id": "AQ034",
    "lesson_id": "A04",
    "type": "multiple_choice",
    "question": "Which product monitors behavior on endpoints, detects signs of compromise, and supports investigation and response?",
    "choices": [
     "DNS",
     "WAF",
     "EDR",
     "CDN"
    ],
    "answer": 2,
    "explanation": "EDR (endpoint detection and response) assumes that intrusion will happen and supports detection and response."
   },
   {
    "id": "AQ035",
    "lesson_id": "A04",
    "type": "multiple_choice",
    "question": "Which is a correct weakness of the traditional perimeter defense model?",
    "choices": [
     "Encrypted communication is not possible",
     "Once an attacker is inside, internal traffic is trusted, so the damage spreads easily",
     "It cannot stop any attacks from outside at all",
     "It can only be used with cloud services"
    ],
    "answer": 1,
    "explanation": "The blurring of the line between \"inside\" and \"outside\", as cloud use and remote work spread, is another reason zero trust has become widespread."
   },
   {
    "id": "AQ036",
    "lesson_id": "A04",
    "type": "multiple_choice",
    "question": "In zero trust, which is the appropriate way to decide whether to allow an access?",
    "choices": [
     "Allow everything if the IP address is in the same country",
     "Decide only by whether the connection comes from the internal network",
     "Allow forever once the user has logged in",
     "Decide each time by combining the result of user authentication, the state of the device (such as its patch level) and the circumstances of the access"
    ],
    "answer": 3,
    "explanation": "Zero trust is the idea of \"never trust, always verify\"."
   },
   {
    "id": "AQ037",
    "lesson_id": "A05",
    "type": "multiple_choice",
    "question": "Which is an appropriate example of an IoC (indicator of compromise)?",
    "choices": [
     "Employees' working hours",
     "The purchase price of a server",
     "IP addresses, domains and malware hash values used in an attack",
     "The design of a website"
    ],
    "answer": 2,
    "explanation": "Sharing and matching IoCs lets other organizations detect the same attack too."
   },
   {
    "id": "AQ038",
    "lesson_id": "A05",
    "type": "multiple_choice",
    "question": "What is the main role of a SOC (security operations center)?",
    "choices": [
     "Planning new products",
     "Managing software sales",
     "Monitoring systems and networks, and detecting, analyzing and reporting attacks",
     "Calculating employees' pay"
    ],
    "answer": 2,
    "explanation": "The SOC handles monitoring and analysis, and works with the CSIRT when an incident occurs."
   },
   {
    "id": "AQ039",
    "lesson_id": "A05",
    "type": "multiple_choice",
    "question": "What is the value of applying the cyber kill chain to defense?",
    "choices": [
     "You can identify the attacker and strike back",
     "One product can stop every attack",
     "Logs no longer need to be kept",
     "You can divide an attack into stages and plan controls that break the chain at an early stage"
    ],
    "answer": 3,
    "explanation": "Placing controls at each stage from reconnaissance to actions on objectives raises the chance of stopping the attack somewhere."
   },
   {
    "id": "AQ040",
    "lesson_id": "A05",
    "type": "multiple_choice",
    "question": "In MITRE ATT&CK, which category corresponds to the attacker's \"goal (why they take that action)\"?",
    "choices": [
     "IoC",
     "Procedures",
     "Tactics",
     "Techniques"
    ],
    "answer": 2,
    "explanation": "Tactics are goals such as \"initial access\" and \"privilege escalation\". Techniques are the ways of achieving those goals."
   },
   {
    "id": "AQ041",
    "lesson_id": "A06",
    "type": "multiple_choice",
    "question": "Which is a correct feature of TLS 1.3?",
    "choices": [
     "Many weak ciphers were kept for compatibility with old cipher suites",
     "It does not use symmetric-key cryptography",
     "It does not encrypt, and only authenticates",
     "Static RSA key exchange, which has no forward secrecy, was removed and the handshake was simplified"
    ],
    "answer": 3,
    "explanation": "TLS 1.3 removed static RSA key exchange, which has no forward secrecy. In normal connections that use certificates, (EC)DHE provides forward secrecy."
   },
   {
    "id": "AQ042",
    "lesson_id": "A06",
    "type": "multiple_choice",
    "question": "Which is the correct role of ECDHE?",
    "choices": [
     "Sharing a symmetric key safely using a temporary key for each session (key exchange)",
     "Calculating the hash value of a file",
     "Storing passwords",
     "Issuing digital certificates"
    ],
    "answer": 0,
    "explanation": "Because a throwaway key is used for each session, forward secrecy is obtained."
   },
   {
    "id": "AQ043",
    "lesson_id": "A06",
    "type": "multiple_choice",
    "question": "What is the main reason TLS can prevent man-in-the-middle (MITM) attacks?",
    "choices": [
     "Verifying the server certificate confirms that the other party is the legitimate server, and the content of the communication is encrypted",
     "Because the IP address is fixed",
     "Because the port number is 443",
     "Because the browser cache is used"
    ],
    "answer": 0,
    "explanation": "Certificate verification lets you tell a fake server apart. That is why it is dangerous to ignore a certificate warning and connect anyway."
   },
   {
    "id": "AQ044",
    "lesson_id": "A06",
    "type": "multiple_choice",
    "question": "Which of these is NOT recommended as a web server setting today?",
    "choices": [
     "Using TLS 1.2 or later",
     "Leaving TLS 1.0 and TLS 1.1 enabled",
     "Preferring key exchange methods with forward secrecy",
     "Setting HSTS"
    ],
    "answer": 1,
    "explanation": "TLS 1.0 and 1.1 have known weaknesses, so they are deprecated and are disabled in the major browsers."
   },
   {
    "id": "AQ045",
    "lesson_id": "A06",
    "type": "multiple_choice",
    "question": "What is the list of domains built into browsers in advance, so that HSTS takes effect from the very first visit, called?",
    "choices": [
     "Root certificate store",
     "HSTS preload list",
     "DNS blacklist",
     "CRL"
    ],
    "answer": 1,
    "explanation": "Normal HSTS takes effect only after one visit. A domain registered on the preload list has HTTPS enforced from the first visit."
   },
   {
    "id": "AQ046",
    "lesson_id": "A07",
    "type": "multiple_choice",
    "question": "When using IaaS, which of these falls within the customer's responsibility?",
    "choices": [
     "The data center's power equipment",
     "Physical entry control at the data center",
     "Hardware maintenance of the physical servers",
     "Applying patches to the OS on virtual machines"
    ],
    "answer": 3,
    "explanation": "In IaaS, everything from the OS upward (OS, middleware, applications and data) is the customer's responsibility."
   },
   {
    "id": "AQ047",
    "lesson_id": "A07",
    "type": "multiple_choice",
    "question": "Which main responsibility stays with the customer even when using SaaS?",
    "choices": [
     "Managing accounts and access rights, and handling the data that is stored",
     "Fixing the application's source code",
     "Applying patches to the server OS",
     "Managing middleware versions"
    ],
    "answer": 0,
    "explanation": "Even with SaaS, the customer manages who things are shared with and which data is put there."
   },
   {
    "id": "AQ048",
    "lesson_id": "A07",
    "type": "multiple_choice",
    "question": "Which mechanism continuously detects cloud misconfigurations (such as storage set to public) and supports fixing them?",
    "choices": [
     "CDN",
     "VPN",
     "DNS",
     "CSPM"
    ],
    "answer": 3,
    "explanation": "CSPM (cloud security posture management) compares cloud settings against rules and detects problems."
   },
   {
    "id": "AQ049",
    "lesson_id": "A07",
    "type": "multiple_choice",
    "question": "Customer data placed in cloud storage could be viewed by anyone. What is the most common cause?",
    "choices": [
     "A power cut at the cloud provider's data center",
     "A slow network line",
     "The screen settings on the user's PC",
     "A mistake in the access permission settings (a wrong public setting)"
    ],
    "answer": 3,
    "explanation": "Most cloud data leaks come from misconfiguration on the customer's side, not from a problem on the provider's side."
   },
   {
    "id": "AQ050",
    "lesson_id": "A07",
    "type": "multiple_choice",
    "question": "Which is the appropriate way to handle a cloud root (top-level) account?",
    "choices": [
     "Set up multi-factor authentication, do not use it for everyday work, and use individual users or roles with the minimum necessary privileges",
     "Issue an access key and embed it in source code",
     "Share the root account among everyone",
     "Set no password"
    ],
    "answer": 0,
    "explanation": "The root account can perform every operation, so the damage is enormous if it is taken over."
   },
   {
    "id": "AQ051",
    "lesson_id": "A08",
    "type": "multiple_choice",
    "question": "Which is a dangerous way to load data received from an untrusted external source in Python?",
    "choices": [
     "Checking it against an allowlist before using it",
     "Loading it with json.loads()",
     "Validating the value and then converting it with int()",
     "Loading it with pickle.loads()"
    ],
    "answer": 3,
    "explanation": "pickle can run arbitrary code when loading, so it is not used for untrusted data."
   },
   {
    "id": "AQ052",
    "lesson_id": "A08",
    "type": "multiple_choice",
    "question": "Which is the correct way to write code that prevents SQL injection with Python's sqlite3?",
    "choices": [
     "cur.execute(\"SELECT * FROM users WHERE name = ?\", (name,))",
     "cur.execute(\"SELECT * FROM users WHERE name = '%s'\" % name)",
     "cur.execute(f\"SELECT * FROM users WHERE name = '{name}'\")",
     "cur.execute(\"SELECT * FROM users WHERE name = '\" + name + \"'\")"
    ],
    "answer": 0,
    "explanation": "Use the \"?\" placeholder and pass the value separately. Building SQL by joining strings or with f-strings is dangerous."
   },
   {
    "id": "AQ053",
    "lesson_id": "A08",
    "type": "multiple_choice",
    "question": "Which tool checks whether the dependency packages used in a Python project have known vulnerabilities?",
    "choices": [
     "pickle",
     "black",
     "pip-audit",
     "venv"
    ],
    "answer": 2,
    "explanation": "pip-audit checks installed packages against a vulnerability database. venv is for virtual environments and black is a code formatter."
   },
   {
    "id": "AQ054",
    "lesson_id": "A08",
    "type": "multiple_choice",
    "question": "Which tool statically analyzes Python source code and detects dangerous code such as the use of eval or shell=True in subprocess?",
    "choices": [
     "tkinter",
     "pip-audit",
     "pytest",
     "Bandit"
    ],
    "answer": 3,
    "explanation": "Bandit points out code that is likely to have security problems. pytest is for testing and tkinter is a GUI library."
   },
   {
    "id": "AQ055",
    "lesson_id": "A08",
    "type": "multiple_choice",
    "question": "Which is the most appropriate way to handle secrets such as API keys and passwords?",
    "choices": [
     "Do not write them in source code. Load them from environment variables or a secrets management service",
     "Write them directly in source code and publish it with Git",
     "Write them in comments",
     "Include them in file names"
    ],
    "answer": 0,
    "explanation": "Once a secret has been published in Git, it is hard to remove it completely from the history. If one leaks, revoke it and issue a new one at once."
   },
   {
    "id": "AQ056",
    "lesson_id": "A09",
    "type": "multiple_choice",
    "question": "Which is the correct description of the \"KEV (Known Exploited Vulnerabilities) catalog\" published by CISA?",
    "choices": [
     "A format for a software bill of materials",
     "A standard that rates the severity of vulnerabilities from 0 to 10",
     "A scheme that gives an identifier to every vulnerability",
     "A list of vulnerabilities confirmed to have been exploited, useful for prioritizing responses"
    ],
    "answer": 3,
    "explanation": "The identifier is CVE, the severity rating standard is CVSS, and the bill of materials is the SBOM. KEV helps you judge \"whether it is actually being used in attacks\"."
   },
   {
    "id": "AQ057",
    "lesson_id": "A09",
    "type": "multiple_choice",
    "question": "Which is the correct range of values for the CVSS base score?",
    "choices": [
     "A to E",
     "0 to 100",
     "1 to 5",
     "0.0 to 10.0"
    ],
    "answer": 3,
    "explanation": "The larger the value, the more severe. For example, 9.0 or above is classed as \"Critical\"."
   },
   {
    "id": "AQ058",
    "lesson_id": "A09",
    "type": "multiple_choice",
    "question": "Which is the most appropriate way to think about prioritizing vulnerability responses?",
    "choices": [
     "Consider not only the CVSS value but also real-world exploitation and the impact on your own systems (such as whether they are exposed to the internet)",
     "Deal with them all together in the once-a-year scheduled maintenance",
     "Deal with them in order from the oldest announcement date",
     "Dealing with them mechanically from the highest CVSS value down is enough"
    ],
    "answer": 0,
    "explanation": "The CVSS base value is a general severity. Decide priority by also considering exploitation (KEV and so on) and your own environment."
   },
   {
    "id": "AQ059",
    "lesson_id": "A09",
    "type": "multiple_choice",
    "question": "Which is the correct description of JVN?",
    "choices": [
     "The name of an antivirus product",
     "A portal site that provides vulnerability-related information and countermeasures for software and other products used in Japan",
     "An international standard for rating the severity of vulnerabilities",
     "The name of a cryptographic algorithm"
    ],
    "answer": 1,
    "explanation": "JVN (Japan Vulnerability Notes) is run jointly by JPCERT/CC and IPA."
   },
   {
    "id": "AQ060",
    "lesson_id": "A09",
    "type": "multiple_choice",
    "question": "A vulnerability has been announced, but the patch cannot be applied right away. What is the appropriate response?",
    "choices": [
     "Stop collecting logs from the system concerned",
     "Do not share the vulnerability information within the company",
     "Do nothing until a patch is available",
     "Apply the workarounds the vendor gives (such as disabling a feature, restricting access, or protecting with a WAF) and plan the patching"
    ],
    "answer": 3,
    "explanation": "Use workarounds to make an attack harder, while monitoring the impact and planning the patching."
   },
   {
    "id": "AQ061",
    "lesson_id": "A10",
    "type": "multiple_choice",
    "question": "Which is a correct example of a supply chain attack?",
    "choices": [
     "Trying passwords by brute force",
     "Peeking at a passer-by's smartphone screen",
     "Sending the target's server a huge number of requests to stop it",
     "Getting into the real target company through a business partner or subsidiary with weak security"
    ],
    "answer": 3,
    "explanation": "Controls are needed that cover not only your own company but also business partners and software suppliers."
   },
   {
    "id": "AQ062",
    "lesson_id": "A10",
    "type": "multiple_choice",
    "question": "Which is an appropriate defense against software supply chain attacks?",
    "choices": [
     "Treat a package as the same one if the name is similar, and install it",
     "Pin the versions of dependency packages, verify hash values and signatures, and keep track of the makeup with an SBOM",
     "Give every developer administrator privileges on production",
     "Always update dependency packages automatically to the latest version without checking them"
    ],
    "answer": 1,
    "explanation": "Knowing and verifying what you take in, and from where, is the basis of supply chain security."
   },
   {
    "id": "AQ063",
    "lesson_id": "A10",
    "type": "multiple_choice",
    "question": "Which route of intrusion has been reported especially often in recent ransomware damage in Japan?",
    "choices": [
     "Exploiting vulnerabilities or credentials of VPN devices and Remote Desktop",
     "A fax sent to the wrong number",
     "Paper documents sent by post",
     "A monitor failure"
    ],
    "answer": 0,
    "explanation": "In the National Police Agency's reports, intrusions through VPN devices and Remote Desktop account for most cases. Fixing vulnerabilities in internet-facing devices and using multi-factor authentication are important."
   },
   {
    "id": "AQ064",
    "lesson_id": "A10",
    "type": "multiple_choice",
    "question": "Which is the most appropriate preparation against ransomware damage?",
    "choices": [
     "Just take out insurance, because paying the ransom always restores everything",
     "Delete all the logs if infected",
     "Keep backups only in a shared folder on the same network",
     "Prepare offline or immutable (unchangeable) backups and practice the recovery procedure"
    ],
    "answer": 3,
    "explanation": "Attackers go after backups too, encrypting or deleting them. Paying does not guarantee recovery or deletion of the stolen data."
   },
   {
    "id": "AQ065",
    "lesson_id": "A10",
    "type": "multiple_choice",
    "question": "Which is correct about IPA's \"10 Major Security Threats\"?",
    "choices": [
     "It covers only threats to individuals",
     "It is a ranking of antivirus software",
     "IPA selects and publishes it every year, based on incidents and other events of the previous year",
     "The International Organization for Standardization publishes it every 10 years"
    ],
    "answer": 2,
    "explanation": "Threats are selected from two viewpoints, \"individuals\" and \"organizations\". Check the latest edition to see which threats are getting attention now."
   },
   {
    "id": "AQ066",
    "lesson_id": "A11",
    "type": "multiple_choice",
    "question": "Which correctly describes the relationship between OAuth 2.0 and OpenID Connect?",
    "choices": [
     "Both are symmetric-key encryption algorithms",
     "OAuth 2.0 is a framework for authorization, and OpenID Connect adds authentication with an ID token on top of it",
     "OAuth 2.0 handles authentication and OpenID Connect handles authorization",
     "OpenID Connect is an old version of OAuth 2.0"
    ],
    "answer": 1,
    "explanation": "OAuth 2.0 is an authorization mechanism that grants access to APIs. For authentication, that is, checking who the user is, you use OpenID Connect, which issues an ID token."
   },
   {
    "id": "AQ067",
    "lesson_id": "A11",
    "type": "multiple_choice",
    "question": "What is the purpose of using PKCE in the authorization code flow?",
    "choices": [
     "To make the user's password longer",
     "To remove the expiry of tokens",
     "To compress the data sent",
     "To stop an attacker from exchanging an intercepted authorization code for tokens"
    ],
    "answer": 3,
    "explanation": "With PKCE, a value known only to the app that started the authorization request is checked when the code is exchanged for tokens. A stolen authorization code cannot be exchanged."
   },
   {
    "id": "AQ068",
    "lesson_id": "A11",
    "type": "multiple_choice",
    "question": "Which is the right way to validate a JWT you receive?",
    "choices": [
     "Verify the signature, issuer (iss), audience (aud) and expiry (exp), and fix the algorithm on the receiving side",
     "Read and use the contents without verifying the signature",
     "Use whatever algorithm is written in the token's header, unconditionally",
     "Accept it even if it has expired"
    ],
    "answer": 0,
    "explanation": "If you skip verification or leave the algorithm up to the token, you end up accepting forged tokens (attacks such as alg=none)."
   },
   {
    "id": "AQ069",
    "lesson_id": "A12",
    "type": "multiple_choice",
    "question": "What is the main reason containers are said to be less isolated than virtual machines?",
    "choices": [
     "They always run with root privileges",
     "They cannot use the network",
     "They share the host's OS kernel",
     "Their images are encrypted"
    ],
    "answer": 2,
    "explanation": "Containers share the host's kernel. A kernel vulnerability or a dangerous setting can let an attacker break out to the host."
   },
   {
    "id": "AQ070",
    "lesson_id": "A12",
    "type": "multiple_choice",
    "question": "Which is an appropriate runtime setting for a container?",
    "choices": [
     "Always run in privileged mode because it is convenient",
     "Run as a non-root user and do not use privileged mode",
     "Mount the host's root directory",
     "Write passwords into the image"
    ],
    "answer": 1,
    "explanation": "Keeping privileges narrow limits the impact on the host and other containers even if the app in the container is compromised."
   },
   {
    "id": "AQ071",
    "lesson_id": "A12",
    "type": "multiple_choice",
    "question": "In Kubernetes, which mechanism limits communication between Pods to only what is needed?",
    "choices": [
     "ConfigMap",
     "ReplicaSet",
     "The Ingress host name",
     "Network policies"
    ],
    "answer": 3,
    "explanation": "Limiting traffic with network policies makes it easier to stop lateral movement to other Pods even if one Pod is compromised."
   }
  ],
  "expert": [
   {
    "id": "EQ001",
    "lesson_id": "E01",
    "type": "multiple_choice",
    "question": "Which mitigation prevents code placed in data areas from being executed?",
    "choices": [
     "DEP/NX",
     "ASLR",
     "Stack canaries",
     "Code signing"
    ],
    "answer": 0,
    "explanation": "DEP/NX makes data areas such as the stack and the heap non-executable. ASLR randomizes the layout, and stack canaries detect overwrites."
   },
   {
    "id": "EQ002",
    "lesson_id": "E01",
    "type": "multiple_choice",
    "question": "Which correctly describes ROP (return-oriented programming)?",
    "choices": [
     "It writes new code onto the stack and runs it there",
     "It tries passwords by brute force",
     "It chains together fragments of instructions already in the program and runs them, getting around DEP/NX",
     "It eavesdrops on traffic to steal credentials"
    ],
    "answer": 2,
    "explanation": "ROP uses only fragments of instructions (gadgets) that are already in executable areas, so DEP/NX, which forbids execution in data areas, cannot stop it."
   },
   {
    "id": "EQ003",
    "lesson_id": "E01",
    "type": "multiple_choice",
    "question": "Under which typical condition is ASLR defeated?",
    "choices": [
     "When the user's password is short",
     "When it is combined with a vulnerability that leaks memory addresses (an information leak)",
     "When TLS is disabled",
     "When logs are not being collected"
    ],
    "answer": 1,
    "explanation": "ASLR assumes that the attacker does not know the addresses. Once addresses leak, the randomization no longer helps."
   },
   {
    "id": "EQ004",
    "lesson_id": "E01",
    "type": "multiple_choice",
    "question": "What is the most fundamental measure against memory corruption vulnerabilities?",
    "choices": [
     "Relying on ASLR alone",
     "Not showing error messages",
     "Changing the program's file name",
     "Using a memory-safe language (such as Rust) so that the vulnerabilities are not introduced in the first place"
    ],
    "answer": 3,
    "explanation": "Mitigations only make attacks harder and can be bypassed. The fundamental measures are not introducing vulnerabilities and fixing those that are found."
   },
   {
    "id": "EQ005",
    "lesson_id": "E02",
    "type": "multiple_choice",
    "question": "Which correctly describes Kerberoasting?",
    "choices": [
     "Requesting service tickets, taking them away, and cracking the service account's password offline",
     "Sending a large amount of traffic to a domain controller to bring it down",
     "Setting up a fake Wi-Fi access point",
     "Infecting a device with malware through an email attachment"
    ],
    "answer": 0,
    "explanation": "A service ticket is encrypted with a key derived from the service account's password. If the password is weak, it is cracked offline."
   },
   {
    "id": "EQ006",
    "lesson_id": "E02",
    "type": "multiple_choice",
    "question": "Which correctly describes pass-the-hash?",
    "choices": [
     "Comparing hash values to detect tampering with a file",
     "Hashing passwords to store them safely",
     "Using a stolen NTLM hash for authentication without knowing the plaintext password",
     "Finding a collision in a hash function"
    ],
    "answer": 2,
    "explanation": "In NTLM authentication, the hash itself can be used to authenticate. Having a hash stolen means the same as having the password stolen."
   },
   {
    "id": "EQ007",
    "lesson_id": "E02",
    "type": "multiple_choice",
    "question": "In a golden ticket attack, which account's key is abused?",
    "choices": [
     "Guest",
     "krbtgt",
     "The local Administrator on each device",
     "An ordinary user's account"
    ],
    "answer": 1,
    "explanation": "With the krbtgt key, an attacker can forge authentication tickets (TGTs) for any user. Recovery involves changing the krbtgt password twice."
   },
   {
    "id": "EQ008",
    "lesson_id": "E02",
    "type": "multiple_choice",
    "question": "Which is an appropriate countermeasure against Kerberoasting?",
    "choices": [
     "Making service account passwords short and easy to remember",
     "Making every user a domain admin",
     "Stopping the collection of authentication logs",
     "Setting long random passwords on service accounts, or using gMSAs"
    ],
    "answer": 3,
    "explanation": "A long random password makes offline cracking impractical. A gMSA is a mechanism that manages and changes the password automatically."
   },
   {
    "id": "EQ009",
    "lesson_id": "E03",
    "type": "multiple_choice",
    "question": "Which correctly describes static analysis of malware?",
    "choices": [
     "Examining strings, imported functions, code and so on without running the malware",
     "Running the malware and observing its behavior",
     "Restarting the infected device",
     "Interviewing the user whose device was infected"
    ],
    "answer": 0,
    "explanation": "Static analysis examines the malware without running it; dynamic analysis runs it in an isolated environment and observes it."
   },
   {
    "id": "EQ010",
    "lesson_id": "E03",
    "type": "multiple_choice",
    "question": "What is the main purpose of packing (compression or encryption) by malware?",
    "choices": [
     "To make the malware run faster",
     "To tell the user that they have been infected",
     "To hinder static analysis and pattern-based detection",
     "To make the file size larger in every case"
    ],
    "answer": 2,
    "explanation": "A packed file unpacks its original code when it runs. Its contents cannot be read as they are, which makes static analysis difficult."
   },
   {
    "id": "EQ011",
    "lesson_id": "E03",
    "type": "multiple_choice",
    "question": "Which is an appropriate environment for dynamic analysis of malware?",
    "choices": [
     "The work PC you normally use",
     "An isolated environment dedicated to analysis and cut off from the production network",
     "The company's production server",
     "A PC shared with your family"
    ],
    "answer": 1,
    "explanation": "Because the malware is actually run, the work is done in an isolated, dedicated environment so that the infection does not spread."
   },
   {
    "id": "EQ012",
    "lesson_id": "E03",
    "type": "multiple_choice",
    "question": "Which correctly describes YARA?",
    "choices": [
     "A protocol that encrypts communication",
     "A standard for rating the severity of vulnerabilities",
     "A product that collects and analyzes logs",
     "A rule format for classifying and detecting malware by features such as strings and byte sequences"
    ],
    "answer": 3,
    "explanation": "With YARA rules, the features found in an analysis can also be used to inspect other files."
   },
   {
    "id": "EQ013",
    "lesson_id": "E04",
    "type": "multiple_choice",
    "question": "In the Pyramid of Pain, which costs the attacker the most when it is detected?",
    "choices": [
     "Their methods (TTPs)",
     "File hash values",
     "IP addresses",
     "Domain names"
    ],
    "answer": 0,
    "explanation": "Hash values and IP addresses can be changed at once, but changing methods means rebuilding the way the attack itself is carried out."
   },
   {
    "id": "EQ014",
    "lesson_id": "E04",
    "type": "multiple_choice",
    "question": "Which attacker activity is called \"living off the land\"?",
    "choices": [
     "Using only unknown malware",
     "Physically breaking into a building",
     "Misusing legitimate tools that come with the OS to stay unnoticed",
     "Sending a large amount of traffic to bring a service down"
    ],
    "answer": 2,
    "explanation": "Because legitimate tools are used, it is hard to find by the features of files. It is detected by behavior, such as the contents of commands and parent-child relationships between processes."
   },
   {
    "id": "EQ015",
    "lesson_id": "E04",
    "type": "multiple_choice",
    "question": "Which correctly describes Sigma?",
    "choices": [
     "A format for writing the features of malware files",
     "A common, product-independent format for detection rules, converted into each SIEM's query language",
     "An identifier given to vulnerabilities",
     "The name of an encryption algorithm"
    ],
    "answer": 1,
    "explanation": "Sigma is a format for detection rules that run against logs. YARA is for the features of files, and CVE is the identifier for vulnerabilities."
   },
   {
    "id": "EQ016",
    "lesson_id": "E04",
    "type": "multiple_choice",
    "question": "Which correctly describes threat hunting?",
    "choices": [
     "Responding only to things that raised an alert",
     "Carrying out an audit once a year",
     "Updating antivirus definition files",
     "Forming a hypothesis without waiting for alerts, and searching the logs for traces of an attack"
    ],
    "answer": 3,
    "explanation": "It is a proactive activity for finding attacks that slipped past the existing rules. Methods that are found become new detection rules."
   },
   {
    "id": "EQ017",
    "lesson_id": "E05",
    "type": "multiple_choice",
    "question": "In AES-GCM, what happens if a nonce is reused with the same key?",
    "choices": [
     "Information about the plaintext leaks, and tamper detection may be broken too",
     "Encryption just gets faster, with no problem",
     "The key is updated automatically",
     "The ciphertext becomes shorter"
    ],
    "answer": 0,
    "explanation": "A nonce is a value that must be used only once with the same key. Reusing it damages both confidentiality and tamper detection."
   },
   {
    "id": "EQ018",
    "lesson_id": "E05",
    "type": "multiple_choice",
    "question": "When a large-scale quantum computer is built, which of these will Shor's algorithm break?",
    "choices": [
     "AES-256",
     "SHA-384",
     "Public-key cryptography such as RSA and elliptic curve cryptography",
     "A sufficiently long random password"
    ],
    "answer": 2,
    "explanation": "Shor's algorithm solves the integer factorization and discrete logarithm problems efficiently. Symmetric-key cryptography and hash functions can cope by using longer keys and outputs."
   },
   {
    "id": "EQ019",
    "lesson_id": "E05",
    "type": "multiple_choice",
    "question": "Which post-quantum cryptography for key establishment did NIST publish as a standard in 2024?",
    "choices": [
     "RSA-OAEP",
     "ML-KEM (FIPS 203)",
     "ECDH",
     "SHA-3"
    ],
    "answer": 1,
    "explanation": "ML-KEM is a method for key establishment (key encapsulation). For signatures, ML-DSA (FIPS 204) and SLH-DSA (FIPS 205) were published."
   },
   {
    "id": "EQ020",
    "lesson_id": "E05",
    "type": "multiple_choice",
    "question": "Which attack is called \"harvest now, decrypt later\"?",
    "choices": [
     "Trying passwords by brute force",
     "Getting data stored without encryption",
     "Deleting backups",
     "Collecting encrypted communications now, and decrypting them in the future with a quantum computer or the like"
    ],
    "answer": 3,
    "explanation": "Information that must stay protected for a long time is exposed to the risk of future decryption from the moment it is sent with today's cryptography. That is why early migration is called for."
   },
   {
    "id": "EQ021",
    "lesson_id": "E06",
    "type": "multiple_choice",
    "question": "When a web app in the cloud has an SSRF vulnerability, what is targeted in particular?",
    "choices": [
     "Temporary credentials that can be obtained from the metadata service",
     "Cookies in the user's browser",
     "The DNS cache",
     "Screenshots of the screen"
    ],
    "answer": 0,
    "explanation": "SSRF lets an attacker make the server send requests to internal addresses. If credentials are obtained from the metadata service, the attacker can operate cloud resources."
   },
   {
    "id": "EQ022",
    "lesson_id": "E06",
    "type": "multiple_choice",
    "question": "Which is a correct effect of requiring AWS IMDSv2?",
    "choices": [
     "The metadata service responds faster",
     "The price of the virtual machine goes down",
     "A token has to be obtained first, which makes it hard to get credentials with a simple SSRF",
     "All of the virtual machine's traffic is blocked"
    ],
    "answer": 2,
    "explanation": "With IMDSv2, you first obtain a token with a dedicated request and then attach it to get the information. A simple SSRF that only lets the attacker specify a URL cannot follow these steps."
   },
   {
    "id": "EQ023",
    "lesson_id": "E06",
    "type": "multiple_choice",
    "question": "Which is a countermeasure against the confused deputy problem, which arises in the mechanism for assuming a role in another account?",
    "choices": [
     "Letting anyone assume every role",
     "Specifying something such as an external ID as a condition for assuming the role",
     "Turning off activity logging",
     "Sharing the root account among several people"
    ],
    "answer": 1,
    "explanation": "Making an external ID a condition stops a third-party service from accessing resources because of a request that impersonates a different customer."
   },
   {
    "id": "EQ024",
    "lesson_id": "E06",
    "type": "multiple_choice",
    "question": "Which is appropriate for managing cloud credentials?",
    "choices": [
     "Writing access keys into the source code",
     "Giving everyone administrator rights",
     "Keeping on using the same access key without changing it",
     "Getting rid of long-lived access keys and using temporary credentials"
    ],
    "answer": 3,
    "explanation": "A long-lived access key can be abused for a long time once it leaks. Temporary credentials through roles and the like reduce the impact of a leak."
   }
  ]
 },
 "websites": {
  "updated": "2026-11-16",
  "groups": [
   {
    "title": "Check the latest threats and alerts",
    "description": "Sites that publish information on new attack methods and vulnerabilities that need action right away. Make a habit of looking about once a week. Most of these sites are in Japanese.",
    "sites": [
     {
      "name": "IPA: Important Security Information",
      "url": "https://www.ipa.go.jp/security/security-alert/index.html",
      "level": "Beginner and up",
      "description": "Summarizes countermeasures for users on highly urgent vulnerabilities and attacks. (Japanese)"
     },
     {
      "name": "JPCERT/CC: Alerts",
      "url": "https://www.jpcert.or.jp/at/",
      "level": "Intermediate and up",
      "description": "Alerts on vulnerabilities and attacks that may cause widespread damage in Japan. Aimed at staff in organizations. (Japanese)"
     },
     {
      "name": "JVN (vulnerability countermeasure information portal)",
      "url": "https://jvn.jp/",
      "level": "Intermediate and up",
      "description": "Vulnerabilities and countermeasures for products used in Japan. Run jointly by JPCERT/CC and IPA. (Japanese)"
     },
     {
      "name": "Council of Anti-Phishing Japan: Urgent Information",
      "url": "https://www.antiphishing.jp/news/alert/",
      "level": "Beginner and up",
      "description": "Shows real phishing emails and fake sites currently in circulation, with screenshots. (Japanese)"
     },
     {
      "name": "National Police Agency: Cyber Affairs Bureau",
      "url": "https://www.npa.go.jp/bureau/cyber/",
      "level": "Beginner and up",
      "description": "Publishes the state of cybercrime (such as statistics on ransomware damage) and alerts. (Japanese)"
     },
     {
      "name": "CISA KEV Catalog",
      "url": "https://www.cisa.gov/known-exploited-vulnerabilities-catalog",
      "level": "Advanced",
      "description": "A list of vulnerabilities confirmed to have been exploited. Used for prioritizing responses. (English)"
     }
    ]
   },
   {
    "title": "Learn from the basics (for beginners)",
    "description": "Easy-to-follow materials made by public bodies for the general public.",
    "sites": [
     {
      "name": "IPA: Koko kara Security! (Security starts here)",
      "url": "https://www.ipa.go.jp/security/kokokara/",
      "level": "Beginner",
      "description": "A portal that gathers learning materials and consultation services on information security. (Japanese)"
     },
     {
      "name": "Ministry of Internal Affairs and Communications: Cybersecurity Site for the Public",
      "url": "https://www.soumu.go.jp/main_sosiki/cybersecurity/kokumin/",
      "level": "Beginner",
      "description": "Explains things systematically, from basic knowledge to measures at home and at work. (Japanese)"
     },
     {
      "name": "Handbook for Safe and Secure Internet Use",
      "url": "https://security-portal.cyber.go.jp/guidance/handbook.html",
      "level": "Beginner",
      "description": "A handbook on using the internet safely, produced by the national body in charge of cybersecurity. (Japanese)"
     },
     {
      "name": "IPA: 10 Major Security Threats",
      "url": "https://www.ipa.go.jp/security/10threats/",
      "level": "Beginner and up",
      "description": "The threats getting attention now, announced every year. There is an edition for individuals and one for organizations. (Japanese)"
     },
     {
      "name": "IPA: Information Security Safety Consultation Service",
      "url": "https://www.ipa.go.jp/security/anshin/about.html",
      "level": "Beginner",
      "description": "Where to turn in Japan when you think you may have been hit by a virus or a scam. (Japanese)"
     }
    ]
   },
   {
    "title": "Learn in more depth (intermediate to advanced)",
    "description": "Information on certification exams, and materials that professionals refer to in their work.",
    "sites": [
     {
      "name": "IPA: Information Security Management Examination",
      "url": "https://www.ipa.go.jp/shiken/kubun/sg.html",
      "level": "Intermediate",
      "description": "A Japanese national examination on managing information security in organizations. A good goal for the intermediate level. (Japanese)"
     },
     {
      "name": "IPA: Registered Information Security Specialist Examination",
      "url": "https://www.ipa.go.jp/shiken/kubun/sc.html",
      "level": "Advanced",
      "description": "A Japanese national qualification for security professionals. A good goal for the advanced level. (Japanese)"
     },
     {
      "name": "IPA: How to Secure Your Website",
      "url": "https://www.ipa.go.jp/security/vuln/websecurity/about.html",
      "level": "Intermediate and up",
      "description": "A standard resource for developers that explains the typical vulnerabilities of web applications and how to counter them. (Japanese)"
     },
     {
      "name": "OWASP Top 10",
      "url": "https://owasp.org/www-project-top-ten/",
      "level": "Advanced",
      "description": "A ranking of the most serious security risks for web applications. It is revised every few years. (English)"
     },
     {
      "name": "MITRE ATT&CK",
      "url": "https://attack.mitre.org/",
      "level": "Advanced",
      "description": "A knowledge base that organizes attackers' tactics and techniques from real attack cases. (English)"
     },
     {
      "name": "NIST SP 800-61 (incident response)",
      "url": "https://csrc.nist.gov/pubs/sp/800/61/r3/final",
      "level": "Advanced",
      "description": "Incident response guidance from the US NIST (Rev. 3, revised in 2025). It is referred to around the world. (English)"
     }
    ]
   },
   {
    "title": "Practice hands-on (legal practice environments)",
    "description": "Always practice attacks in an environment where you have permission.",
    "sites": [
     {
      "name": "picoCTF",
      "url": "https://picoctf.org/",
      "level": "Beginner and up",
      "description": "A CTF (a game of competing in security skills) for beginners. You learn by solving challenges. (English)"
     },
     {
      "name": "OWASP Juice Shop",
      "url": "https://owasp.org/www-project-juice-shop/",
      "level": "Intermediate and up",
      "description": "A practice web application made vulnerable on purpose. You run it on your own PC to practice. (English)"
     }
    ]
   }
  ]
 },
 "certifications": {
  "description": "An overview of the main security-related certifications, with how to take them, basic exam facts, and how to apply. Difficulty is shown by the number of ☆: the more stars, the harder (a rough guide). The content was checked against the official sites in November 2026 (December 2026 for the personal information protection certification). Exam times, numbers of questions, passing lines and fees can change with the period or year, so always check the latest information on the official site before you apply.",
  "cbt_note": "CBT (computer-based testing) is a way of taking an exam in which you answer questions shown on a computer screen using the mouse and keyboard. No paper answer sheets are used. For many exams you choose and book the test center and the date and time yourself, and can take the exam at any time of year.",
  "categories": [
   {
    "name": "Japan (national examinations run by IPA)",
    "items": [
     {
      "name": "Information Technology Passport Examination (IP)",
      "summary": "A Japanese national examination on basic IT knowledge. The basics of information security are also covered.",
      "target": "People who are about to start learning IT or security.",
      "format": "Multiple choice (CBT, available year-round)",
      "difficulty": 1,
      "spec": [
       "Exam time: 120 minutes",
       "Number of questions: 100",
       "Passing line: an overall score of 600 or more (out of 1,000), and 300 or more in each of the three field scores",
       "Exam fee: 7,500 yen (tax included)"
      ],
      "exam_method": [
       "It is a CBT exam taken on a computer.",
       "It can be taken year-round, and you choose the date, time and test center yourself.",
       "Because of a system replacement, the exam is scheduled to be suspended from December 28, 2026 and to resume in late January 2027. A new examination system is planned from fiscal 2027, so check the latest information from IPA before planning to take it."
      ],
      "how_to_apply": [
       "Check the application period and the exam format on IPA's list of examination categories",
       "Follow the guidance to the application site, choose the date, time and test center, and apply"
      ],
      "official_url": "https://www.ipa.go.jp/shiken/kubun/list.html"
     },
     {
      "name": "Information Security Management Examination (SG)",
      "summary": "A Japanese national examination on managing information security. It covers risk treatment, the ISMS, related laws and so on.",
      "target": "People involved in managing and operating information security in an organization.",
      "format": "Subject A and Subject B are both multiple choice (CBT, available year-round)",
      "difficulty": 2,
      "spec": [
       "Exam time: 120 minutes (Subjects A and B together)",
       "Number of questions: 60",
       "Passing line: 600 or more (out of 1,000)",
       "Exam fee: 7,500 yen (tax included)"
      ],
      "exam_method": [
       "It is a CBT exam that can be taken year-round.",
       "You choose the date, time and test center yourself when you apply.",
       "Because of a system replacement, the exam is scheduled to be suspended from December 28, 2026 and to resume in late January 2027. Check the latest status with IPA before planning to take it."
      ],
      "how_to_apply": [
       "Go from IPA's overview page to the application site run by its contractor",
       "Choose the test center and the date and time, and apply",
       "Dates are limited around the suspension period, so check the status before applying"
      ],
      "official_url": "https://www.ipa.go.jp/shiken/kubun/sg.html"
     },
     {
      "name": "Fundamental Information Technology Engineer Examination (FE)",
      "summary": "A Japanese national examination on the fundamentals for IT engineers. It covers algorithms, networks, databases, information security and so on.",
      "target": "People aiming to become IT engineers, and people who want to learn IT fundamentals systematically.",
      "format": "Subject A and Subject B are both multiple choice (CBT, available year-round)",
      "difficulty": 3,
      "spec": [
       "Exam time: Subject A 90 minutes, Subject B 100 minutes (190 minutes in total)",
       "Number of questions: Subject A 60, Subject B 20",
       "Passing line: 600 or more (out of 1,000) in each of Subject A and Subject B",
       "Exam fee: 7,500 yen (tax included)"
      ],
      "exam_method": [
       "It is a CBT exam that can be taken year-round.",
       "You choose the date, time and test center yourself when you apply. There are test centers all over Japan.",
       "Because you decide the exam date yourself, it is easy to fit the exam to your study plan.",
       "Because of a system replacement, the exam is scheduled to be suspended from December 28, 2026 and to resume in late January 2027. Check the latest status with IPA before planning to take it."
      ],
      "how_to_apply": [
       "Check the application period and the exam format on IPA's list of examination categories",
       "Follow the guidance to the application site, choose the date, time and test center, and apply"
      ],
      "official_url": "https://www.ipa.go.jp/shiken/kubun/list.html"
     },
     {
      "name": "Registered Information Security Specialist Examination (SC)",
      "summary": "A Japanese national qualification for cybersecurity professionals. It has Subject A (multiple choice), which tests knowledge, and Subject B (written answers), which tests applied ability.",
      "target": "People responsible for planning, designing and operating security measures.",
      "format": "Subjects A-1 and A-2: multiple choice. Subject B: written answers (CBT in fiscal 2026)",
      "difficulty": 4,
      "spec": [
       "Exam time: Subject A-1 50 minutes, Subject A-2 40 minutes, Subject B 150 minutes",
       "Number of questions: Subject A-1 30, Subject A-2 25, Subject B answer 2 out of 4",
       "Passing line: 60 or more out of 100 in each subject (the standard must be met in every subject)",
       "Exam fee: 7,500 yen (tax exempt)"
      ],
      "exam_method": [
       "In fiscal 2026 it is a CBT exam held twice a year, in a first and a second session. Subject A and Subject B are taken in separate periods.",
       "For the second session of fiscal 2026, applications are scheduled for January 27 to February 27, 2027, Subject A for February 20 to March 2, and Subject B for March 16 to March 28.",
       "A new examination system is planned from fiscal 2027, so always check the latest information on IPA's official page.",
       "Passing the exam alone does not let you use the title. After passing, you need to apply to IPA for registration."
      ],
      "how_to_apply": [
       "Check that year's application period and exam schedule on IPA's official page",
       "Apply online and pay the exam fee",
       "After passing, apply to IPA for registration to be able to use the title (registration takes place twice a year)"
      ],
      "official_url": "https://www.ipa.go.jp/shiken/kubun/sc.html"
     }
    ]
   },
   {
    "name": "Japan (certifications from private organizations)",
    "items": [
     {
      "name": "Certified Personal Information Protection Specialist (Kojin Joho Hogoshi)",
      "summary": "A Japanese private certification of understanding of the Act on the Protection of Personal Information and the My Number Act, and of the knowledge needed to manage personal information safely. It is certified by the All Japan Information Learning Promotion Association. (The English name is a translation for this site.)",
      "target": "People who handle the personal information of customers or employees, such as staff in general affairs, HR and sales, and personal information managers.",
      "format": "Multiple choice (answer sheets at public venues; on a computer for CBT and online)",
      "difficulty": 2,
      "spec": [
       "Exam time: 150 minutes",
       "Number of questions: 100 (50 each in Parts I and II)",
       "Passing line: 70% or more correct in each of Parts I and II (may be adjusted according to the difficulty of the questions)",
       "Exam fee: 14,300 yen for general applicants (tax included, from the March 2027 exam). Discounted to 11,440 yen for those aged 22 or under and 12,870 yen for retakes"
      ],
      "exam_method": [
       "You can choose from three ways: (1) public venues around Japan (answer sheet), (2) CBT on a computer at a test center (a venue fee of 1,500 yen is added), or (3) online IBT at home or elsewhere (3,000 yen is added for return shipping of a 360-degree camera on loan).",
       "The exam is held about four times a year. The 2027 dates are planned for March 14, June 27, September 19 and December 19. CBT may be held on different dates and times.",
       "Part I is \"Understanding the Act on the Protection of Personal Information and the My Number Act\" and Part II is \"Measures for protecting personal information, and information security\". The standard must be met in both.",
       "According to the official site, the average pass rate to date is 41.5%.",
       "The certification card for successful candidates is valid for two years and can be renewed. The certification itself does not lapse when the card expires."
      ],
      "how_to_apply": [
       "Check the exam date and application deadline on the official site (for the March 14, 2027 exam, the deadline is January 28, 2027)",
       "From the application section of the official site, choose a public venue, CBT or online IBT and apply (applications cannot be cancelled)",
       "Pay the exam fee",
       "Check the admission ticket, which arrives at least 10 days before the exam. For a public venue, attach a photo (4 cm x 3 cm) and bring it with you"
      ],
      "official_url": "https://www.joho-gakushu.or.jp/piip/",
      "apply_url": "https://www.joho-gakushu.or.jp/piip/index.php#moushikomi",
      "practice": "privacy"
     }
    ]
   },
   {
    "name": "International (certifications from private organizations)",
    "items": [
     {
      "name": "CompTIA Security+",
      "summary": "A vendor-neutral international certification on the fundamentals and practical knowledge of security.",
      "target": "People entering the security field, and IT practitioners.",
      "format": "Multiple-choice and performance-based questions",
      "difficulty": 3,
      "spec": [
       "Exam time: 90 minutes",
       "Number of questions: up to 90 (including multiple-choice and performance-based questions)",
       "Passing line: 750 or more (on a scale of 100 to 900)",
       "Exam fee: check the official site (the published price as of January 2025 was 404 US dollars; it varies by region and time)"
      ],
      "exam_method": [
       "Besides taking it at a test center, you can choose to take it online from home or the office (OnVUE).",
       "You book the exam date and time with Pearson VUE using a voucher.",
       "Taking it online requires checking the conditions for your testing environment (camera, microphone and so on). Check the conditions on the official site.",
       "The figures above are for the current version (SY0-701). A move to a new version has been announced, so check on the official site which version you will take."
      ],
      "how_to_apply": [
       "Check the exam content and how to prepare on CompTIA's official site",
       "Buy an exam voucher",
       "On the Pearson VUE booking site, choose the date, time and test center (or delivery method) and book"
      ],
      "official_url": "https://www.comptia.org/en-us/certifications/security/"
     },
     {
      "name": "CISSP (Certified Information Systems Security Professional)",
      "summary": "An advanced international certification for information security managers. Questions come from eight domains.",
      "target": "People with work experience who are involved in managing or designing security.",
      "format": "Multiple-choice and similar questions (computerized adaptive testing, CAT). Available in several languages, including Japanese",
      "difficulty": 5,
      "spec": [
       "Exam time: 3 hours",
       "Number of questions: 100 to 150 (it is adaptive, so the number differs by candidate)",
       "Passing line: 700 or more (out of 1,000)",
       "Exam fee: 749 US dollars (it changes with tax and exchange rates, so check the official site)"
      ],
      "exam_method": [
       "It is taken at a test center (Pearson VUE).",
       "With Pearson VUE you can choose and book the date, time and test center yourself.",
       "To be certified, you need a certain amount of work experience as well as passing the exam. Check the conditions in ISC2's official information."
      ],
      "how_to_apply": [
       "Check the requirements (such as work experience) on ISC2's official site",
       "Register on ISC2's application page and agree to the terms",
       "After registering, book the date, time and test center with Pearson VUE"
      ],
      "official_url": "https://www.isc2.org/Certifications/CISSP",
      "apply_url": "https://www.isc2.org/register-for-exam?exam=CISSP"
     }
    ]
   }
  ]
 },
 "practice": {
  "title": "Personal Information Protection study corner",
  "description": "Lessons and original four-choice questions that follow the scope of the Certified Personal Information Protection Specialist exam (Parts I and II). No past or official sample questions are reproduced.",
  "notes": [
   "The questions are based on Japanese law in force as of December 2026 and on the guidelines of the Personal Information Protection Commission (PPC).",
   "The amended Act on the Protection of Personal Information promulgated on July 17, 2026 takes effect, in principle, within two years of promulgation. It is not yet reflected in this study corner.",
   "This study corner is for study and is not affiliated with the organization that runs the exam. For decisions at work, always check the law and the guidelines."
  ],
  "sections": [
   {
    "id": "P1",
    "name": "Act on the Protection of Personal Information",
    "description": "Part I. Definitions, rules for acquiring, using and providing information, responding to leaks, requests from individuals and so on"
   },
   {
    "id": "P2",
    "name": "My Number Act",
    "description": "Part I. When an Individual Number may be used, limits on providing it, identity verification, disposal, Corporate Numbers and so on"
   },
   {
    "id": "P3",
    "name": "Protective measures and information security",
    "description": "Part II. Organizational, human, physical and technical security control measures, defenses against threats and so on"
   }
  ],
  "links": [
   {
    "name": "PPC: laws and guidelines (Japanese)",
    "url": "https://www.ppc.go.jp/personalinfo/legal/"
   },
   {
    "name": "PPC: the 2026 amendment of the Act (Japanese)",
    "url": "https://www.ppc.go.jp/personalinfo/legal/r8kaiseihogohou/"
   },
   {
    "name": "Official exam site (Japanese)",
    "url": "https://www.joho-gakushu.or.jp/piip/"
   }
  ],
  "lessons": [
   {
    "id": "PL01",
    "section": "P1",
    "category": "Privacy law",
    "title": "Basics and terms of the Act on the Protection of Personal Information",
    "summary": "Knowing the difference between personal information, personal data and retained personal data makes the whole law easier to understand.",
    "content": [
     "The Act aims to protect the rights and interests of individuals while taking into account the usefulness of personal information.",
     "Personal information: information about a living individual that can identify a specific person (including information that can easily be matched with other information to do so), or that contains an individual identification code.",
     "Individual identification code: a code designated by cabinet order as able to identify a person by itself, such as face or fingerprint data, passport numbers, driver's license numbers and Individual Numbers.",
     "Special care-required personal information: information that needs particular care so that it does not lead to unfair discrimination or prejudice, such as race, creed, social status, medical history and criminal record.",
     "Personal information that makes up a personal information database is called \"personal data\". Of that, data the business has authority to disclose or correct is called \"retained personal data\". The range narrows in that order, and the duties increase.",
     "Anyone who uses a personal information database for a business is a \"personal information handling business operator\", regardless of how many people's data they handle or whether they are for profit. Small companies, non-profits and neighborhood associations are included."
    ],
    "key_points": [
     "Personal information = information about a living individual",
     "Personal information > personal data > retained personal data",
     "Handle special care-required information with extra caution",
     "The law applies regardless of numbers or profit"
    ],
    "keywords": [
     "personal information",
     "individual identification code",
     "special care-required personal information",
     "personal data",
     "retained personal data",
     "business operator"
    ],
    "reference_url": "https://www.ppc.go.jp/personalinfo/legal/guidelines_tsusoku/"
   },
   {
    "id": "PL02",
    "section": "P1",
    "category": "Privacy law",
    "title": "Rules for acquisition and use",
    "summary": "The basic rule is to decide and communicate what the information is for, and use it only within that range.",
    "content": [
     "Specifying the purpose: decide as concretely as possible what the information will be used for. Wording such as \"for our business activities\" is not enough.",
     "Proper acquisition: do not acquire information by improper means, such as lying or hiding the purpose.",
     "Notifying or announcing the purpose: after acquiring information, promptly notify the individual or announce the purpose, unless it was announced in advance. When acquiring it directly from the individual through an application or entry form, indicate the purpose beforehand.",
     "Limits on use: using information beyond what the purpose requires needs, as a rule, the individual's prior consent. There are exceptions, such as cases based on law.",
     "Ban on inappropriate use: do not use information in a way that may encourage or induce illegal or unjust acts.",
     "Special care-required personal information must not, as a rule, be acquired without the individual's consent."
    ],
    "key_points": [
     "Specify the purpose concretely",
     "Indicate it beforehand when acquiring directly",
     "Use beyond the purpose needs consent as a rule",
     "Improper acquisition and inappropriate use are banned"
    ],
    "keywords": [
     "purpose of use",
     "proper acquisition",
     "notice and announcement",
     "use beyond the purpose",
     "inappropriate use",
     "consent"
    ],
    "reference_url": "https://www.ppc.go.jp/personalinfo/legal/guidelines_tsusoku/"
   },
   {
    "id": "PL03",
    "section": "P1",
    "category": "Privacy law",
    "title": "Security control and responding to leaks",
    "summary": "Learn the duty to protect personal data, and whom to inform and by when if it leaks.",
    "content": [
     "Security control: you have a duty to take necessary and appropriate measures to prevent personal data from being leaked, lost or damaged.",
     "Supervising workers and contractors: you have a duty to supervise workers, including part-time and dispatched staff as well as full-time employees, and companies entrusted with handling the data.",
     "Accuracy and erasure: strive to keep data accurate and up to date within the range the purpose requires, and to erase it without delay when it is no longer needed.",
     "Four kinds of leak must be reported and notified: those that (1) include special care-required personal information, (2) may cause financial damage, (3) may have been carried out for an improper purpose, or (4) affect more than 1,000 individuals.",
     "Reports to the Personal Information Protection Commission are made in two stages: a preliminary report within roughly 3 to 5 days of learning of the leak, and a final report within 30 days, or 60 days if an improper purpose is possible.",
     "The individuals must also be notified. If that is difficult, take alternative measures such as a public announcement and an inquiry desk."
    ],
    "key_points": [
     "Security control, and supervision of workers and contractors",
     "Four kinds of leak must be reported",
     "Preliminary: 3 to 5 days; final: 30 days (60 for improper purposes)",
     "The individuals must be notified too"
    ],
    "keywords": [
     "security control measures",
     "supervising contractors",
     "leak reporting",
     "preliminary report",
     "final report",
     "notifying individuals"
    ],
    "reference_url": "https://www.ppc.go.jp/personalinfo/legal/leakAction/"
   },
   {
    "id": "PL04",
    "section": "P1",
    "category": "Privacy law",
    "title": "Rules for providing data to third parties",
    "summary": "Passing personal data to outsiders needs the individual's consent as a rule. Learn the exceptions and the duty to keep records too.",
    "content": [
     "Providing personal data to a third party requires, as a rule, the individual's prior consent. Exceptions include cases based on law, and cases where it is needed to protect a person's life and the like and consent is difficult to obtain.",
     "Cases that do not count as a \"third party\": (1) entrustment within the range needed for the purpose, (2) business succession such as a merger, and (3) joint use where the required matters have been notified to the individual or made easily accessible in advance.",
     "Opt-out: a procedure for providing data without consent on conditions such as stopping provision at the individual's request. The required matters must be notified to individuals or made accessible, and filed with the Personal Information Protection Commission. Special care-required information and some other data are excluded.",
     "Third parties in foreign countries: as a rule, you need the individual's consent to provision to a third party abroad. When obtaining it, give the individual information such as the country's name and its system for protecting personal information.",
     "Record keeping: as a rule, both the provider and the recipient make and keep records, in principle for three years. The recipient also confirms matters such as how the other party acquired the data."
    ],
    "key_points": [
     "Provision to third parties needs consent as a rule",
     "Entrustment, succession and joint use are not \"third parties\"",
     "Opt-out requires filing with the Commission",
     "Keep records of provision and receipt, in principle for three years"
    ],
    "keywords": [
     "provision to third parties",
     "entrustment",
     "joint use",
     "opt-out",
     "third party in a foreign country",
     "confirmation and records"
    ],
    "reference_url": "https://www.ppc.go.jp/personalinfo/legal/guidelines_tsusoku/"
   },
   {
    "id": "PL05",
    "section": "P1",
    "category": "Privacy law",
    "title": "Individuals' rights and responding to requests",
    "summary": "Individuals can request disclosure, correction, suspension of use and more for their own data. Learn how a business should respond.",
    "content": [
     "Letting people know: make matters such as the business's name, the purposes of use of all retained personal data, the request procedures and where to complain available to individuals.",
     "Disclosure: an individual can request disclosure of retained personal data, specifying a method such as an electronic record or a written document. Records of provision to third parties can also be disclosed.",
     "Correction: if the content is not factual, the individual can request correction, addition or deletion. The business investigates without delay, acts on the result and notifies the individual.",
     "Suspension of use: this can be requested not only for use beyond the purpose or improper acquisition, but also when the business no longer needs the data or when a leak subject to reporting has occurred.",
     "Fees: if you charge a fee for disclosure and the like, set an amount within a reasonable range that takes actual costs into account.",
     "Complaints: strive to handle complaints appropriately and promptly, by setting up a contact point and procedures."
    ],
    "key_points": [
     "The individual can specify the method of disclosure",
     "Correction can be requested for data that is not factual",
     "Suspension can be requested for data no longer needed",
     "Set fees within a reasonable range"
    ],
    "keywords": [
     "disclosure",
     "correction",
     "suspension of use",
     "third-party provision records",
     "fees",
     "complaint handling"
    ],
    "reference_url": "https://www.ppc.go.jp/personalinfo/legal/guidelines_tsusoku/"
   },
   {
    "id": "PL06",
    "section": "P1",
    "category": "Privacy law",
    "title": "Pseudonymously processed, anonymously processed and personally referable information",
    "summary": "A summary of three categories for making use of data, and how the rules differ.",
    "content": [
     "Pseudonymously processed information: processed so that a person cannot be identified unless it is matched with other information, for example by deleting names or replacing them with codes. It is mainly for internal analysis, and providing it to third parties is prohibited as a rule.",
     "Anonymously processed information: processed so that a person cannot be identified and the original information cannot be restored. It can be provided to third parties without consent if duties such as announcing the items it contains are observed.",
     "For both, matching with other information in order to identify the original person is prohibited.",
     "Personally referable information: information about a living individual, such as web browsing history or location, that is not personal information, pseudonymously processed information or anonymously processed information.",
     "If the recipient is expected to acquire personally referable information as personal data, you must confirm that the individual's consent has been obtained.",
     "Statistical information: information from several people that has been combined so that it no longer corresponds to any specific individual is not personal information."
    ],
    "key_points": [
     "Pseudonymous = mainly internal analysis; anonymous = can be provided",
     "Matching to identify a person is prohibited",
     "Confirm consent if browsing history becomes personal data at the recipient"
    ],
    "keywords": [
     "pseudonymously processed information",
     "anonymously processed information",
     "personally referable information",
     "ban on identification",
     "statistical information",
     "cookie"
    ],
    "reference_url": "https://www.ppc.go.jp/personalinfo/legal/guidelines_tsusoku/"
   },
   {
    "id": "PL07",
    "section": "P2",
    "category": "My Number Act",
    "title": "Basics of the My Number Act",
    "summary": "The law limits when an Individual Number may be used. This lesson focuses on where it is stricter than general privacy law.",
    "content": [
     "An Individual Number (My Number) has 12 digits. Personal information that contains an Individual Number is called \"specific personal information\".",
     "Limits on use: it can be used only for work set by law, such as social security, tax and disaster response. Companies use it for things like withholding tax slips and social insurance procedures. As a rule, it cannot be used for other purposes even with the individual's consent.",
     "Limits on provision, collection and storage: except where the law allows, you must not ask for an Individual Number, or provide, collect or store specific personal information.",
     "Identity verification: when receiving an Individual Number from a person, check both that the number is correct and that the person is its holder.",
     "Subcontracting: this is not possible without the permission of the original entrusting party.",
     "Disposal: when the number is no longer needed for the work and the legal retention period has passed, dispose of or delete it as soon as possible in a way that cannot be restored.",
     "A Corporate Number has 13 digits, is published and can be freely used by anyone. It is handled very differently from an Individual Number."
    ],
    "key_points": [
     "Usable only for social security, tax, disaster response and the like",
     "Cannot be used for other purposes even with consent",
     "Check both the number and the identity",
     "Subcontracting needs the original party's permission"
    ],
    "keywords": [
     "Individual Number",
     "specific personal information",
     "identity verification",
     "subcontracting",
     "disposal",
     "Corporate Number"
    ],
    "reference_url": "https://www.ppc.go.jp/legal/policy/my_number_guideline_jigyosha/"
   },
   {
    "id": "PL08",
    "section": "P3",
    "category": "Measures and security",
    "title": "Organizational and human security control",
    "summary": "Make rules and a structure, train people, then check and improve. This is the foundation of security control.",
    "content": [
     "First, identify the personal information the organization holds, list it in a register, and find the risks along the flow from acquisition to disposal.",
     "Prepare a basic policy on protecting personal data, and handling rules for each stage: acquisition, use, storage, provision and disposal.",
     "Organizational measures: appoint a person responsible, operate according to the rules, prepare a means of checking how data is handled (such as a register), set up a reporting structure for leaks, and review through regular checks and audits.",
     "Human measures: give workers regular education and training, and include confidentiality matters in the work rules.",
     "Audits are carried out by someone independent of the audited department, and lead to improvement through the Plan-Do-Check-Act (PDCA) cycle.",
     "For contractors, set selection criteria, stipulate security control and subcontracting conditions in the contract, and regularly check how data is handled."
    ],
    "key_points": [
     "Start by listing personal information in a register",
     "Organizational = structure, rules, checks; human = training",
     "Audits are done by someone independent",
     "Supervise contractors by selection, contract and checks"
    ],
    "keywords": [
     "basic policy",
     "handling rules",
     "organizational measures",
     "human measures",
     "audit",
     "PDCA"
    ],
    "reference_url": "https://www.ppc.go.jp/personalinfo/legal/guidelines_tsusoku/"
   },
   {
    "id": "PL09",
    "section": "P3",
    "category": "Measures and security",
    "title": "Physical security control in the office",
    "summary": "Measures in visible places: entry and exit, documents on desks, and taking out or disposing of equipment.",
    "content": [
     "Managing areas: separate server rooms and offices where personal data is handled, control entry and keep records. Watch out for tailgating, where someone follows an authorized person in.",
     "Preventing theft: keep documents, equipment and storage media in locked cabinets, and secure laptops with cable locks.",
     "Preventing prying eyes: when you leave your seat, put documents away (clear desk) and lock the screen (clear screen). Think about the direction of screens and use privacy filters.",
     "Carrying data: when taking personal data out, set rules for approval and records, protect it with encryption and passwords, and include only what is needed.",
     "Disposal: use methods that cannot be restored, such as shredding or dissolving documents, and erasing storage devices with dedicated software or destroying them physically. Keep a record.",
     "Disaster measures: prepare a UPS (uninterruptible power supply) for power cuts, keep backups in a distant place and practice the recovery procedure."
    ],
    "key_points": [
     "Separate areas and record entry and exit",
     "Clear desk and clear screen",
     "Taking data out: approval, records, encryption",
     "Dispose in a way that cannot be restored, and keep records"
    ],
    "keywords": [
     "entry control",
     "tailgating",
     "clear desk",
     "clear screen",
     "disposal",
     "UPS"
    ],
    "reference_url": "https://www.ppc.go.jp/personalinfo/legal/guidelines_tsusoku/"
   },
   {
    "id": "PL10",
    "section": "P3",
    "category": "Measures and security",
    "title": "Technical security control and defending against threats",
    "summary": "How to protect systems, and how to prepare for everyday accidents such as misdirected email and insider wrongdoing.",
    "content": [
     "Technical measures: (1) access control (limiting who can use what), (2) identifying and authenticating people who access data, (3) preventing unauthorized access from outside, and (4) preventing leaks when information systems are used.",
     "Give each person their own ID and do not share IDs. Review rights immediately when someone moves or leaves. Use multi-factor authentication for important systems.",
     "Against attacks from outside, combine applying updates, anti-malware measures, firewalls and log monitoring.",
     "Against insider wrongdoing, minimizing rights, collecting and regularly checking logs, and restricting storage media are effective. Letting people know they are monitored also deters it.",
     "Prevent misdirected email by checking recipients and attachments before sending, using a function that holds outgoing mail briefly, and using BCC or a mailing system for bulk mail.",
     "Encrypting data limits the damage if it is lost or stolen. Personal data protected by advanced encryption or similar measures is excluded from the leak reporting requirement."
    ],
    "key_points": [
     "Access control, identification and authentication, blocking intrusion, preventing leaks",
     "Do not share IDs, and keep rights to a minimum",
     "Do not just collect logs; check them regularly",
     "Prevent misdirected mail with checks, BCC and mailing systems"
    ],
    "keywords": [
     "access control",
     "identification and authentication",
     "logs",
     "insider wrongdoing",
     "misdirected email",
     "encryption"
    ],
    "reference_url": "https://www.ppc.go.jp/personalinfo/legal/guidelines_tsusoku/"
   }
  ],
  "questions": [
   {
    "id": "PQ001",
    "section": "P1",
    "lesson_id": "PL01",
    "type": "multiple_choice",
    "question": "Which correctly describes \"personal information\" under Japan's Act on the Protection of Personal Information?",
    "choices": [
     "All information about deceased persons is included, even if it relates to nobody else",
     "Publicly available information is never personal information",
     "Information about a living individual that, for example, can identify a specific person",
     "Information about a company itself, such as its sales, is included"
    ],
    "answer": 2,
    "explanation": "Personal information is \"information about a living individual\". Public information is still personal information if it can identify a specific person. If information about a deceased person is also information about a living person, such as a surviving family member, it is treated as that living person's information."
   },
   {
    "id": "PQ002",
    "section": "P1",
    "lesson_id": "PL01",
    "type": "multiple_choice",
    "question": "Which of these is an \"individual identification code\", designated by cabinet order as able to identify a specific person by itself?",
    "choices": [
     "A passport number",
     "A company's main telephone number",
     "A postal code",
     "A product model number"
    ],
    "answer": 0,
    "explanation": "Individual identification codes include codes that convert physical features such as a face or fingerprints for use on a computer, and numbers such as passport numbers, basic pension numbers, driver's license numbers and Individual Numbers."
   },
   {
    "id": "PQ003",
    "section": "P1",
    "lesson_id": "PL01",
    "type": "multiple_choice",
    "question": "Which of these is \"special care-required personal information\"?",
    "choices": [
     "A name",
     "An email address",
     "The name of an employer",
     "Medical history"
    ],
    "answer": 3,
    "explanation": "Special care-required personal information needs particular care so that it does not lead to unfair discrimination or prejudice. It includes race, creed, social status, medical history, criminal record and the fact of having suffered damage from a crime."
   },
   {
    "id": "PQ004",
    "section": "P1",
    "lesson_id": "PL02",
    "type": "multiple_choice",
    "question": "What is required, as a rule, to acquire special care-required personal information?",
    "choices": [
     "Reporting it within the company after acquiring it",
     "Obtaining the individual's consent in advance",
     "Obtaining permission from the Personal Information Protection Commission",
     "Publishing the acquired information immediately"
    ],
    "answer": 1,
    "explanation": "Except in cases such as those based on law, special care-required personal information must not be acquired without the individual's prior consent."
   },
   {
    "id": "PQ005",
    "section": "P1",
    "lesson_id": "PL02",
    "type": "multiple_choice",
    "question": "Which is the most appropriate way to specify the purpose of using personal information?",
    "choices": [
     "Writing only \"for our business activities\" is sufficient",
     "Specify it concretely enough that the individual can reasonably expect how the information will be used",
     "The purpose can be decided after the information has been used",
     "Once decided, the purpose can never be changed"
    ],
    "answer": 1,
    "explanation": "The purpose must be specified as far as possible. Abstract wording such as \"for our business activities\" does not count as specifying it. It can be changed within a range reasonably recognized as related to the original purpose."
   },
   {
    "id": "PQ006",
    "section": "P1",
    "lesson_id": "PL02",
    "type": "multiple_choice",
    "question": "What is required, as a rule, to handle personal information beyond what is needed to achieve the specified purpose?",
    "choices": [
     "Approval at an internal meeting is enough",
     "It is enough to notify the individual after the use",
     "Conducting an anonymous survey",
     "Obtaining the individual's consent in advance"
    ],
    "answer": 3,
    "explanation": "Use beyond the purpose requires, as a rule, the individual's prior consent. Exceptions include cases based on law, and cases where it is needed to protect a person's life, body or property and consent is difficult to obtain."
   },
   {
    "id": "PQ007",
    "section": "P1",
    "lesson_id": "PL02",
    "type": "multiple_choice",
    "question": "What is required, as a rule, when you acquire personal information written on a document, such as an application form, directly from the individual?",
    "choices": [
     "Clearly indicating the purpose of use to the individual in advance",
     "Publishing the purpose of use within one year of acquisition",
     "Stating the purpose of use only if the individual asks",
     "Notifying the police that you acquired it"
    ],
    "answer": 0,
    "explanation": "When information is acquired directly from the individual in writing (including web entry forms), the purpose of use must be clearly indicated in advance. Urgent need to protect someone's life and the like is an exception."
   },
   {
    "id": "PQ008",
    "section": "P1",
    "lesson_id": "PL04",
    "type": "multiple_choice",
    "question": "Which is the correct principle for providing personal data to a third party?",
    "choices": [
     "Consent is not needed if the recipient is a company in Japan",
     "Providing it to group companies is always free of restrictions",
     "The individual's consent must be obtained in advance",
     "Consent is not needed if it is provided free of charge"
    ],
    "answer": 2,
    "explanation": "Providing personal data to a third party requires, as a rule, the individual's prior consent. A group company that is a separate legal entity is a third party (entrustment, business succession and joint use that meets the conditions are not treated as provision to a \"third party\")."
   },
   {
    "id": "PQ009",
    "section": "P1",
    "lesson_id": "PL04",
    "type": "multiple_choice",
    "question": "Which of these may not be provided to a third party through the opt-out procedure?",
    "choices": [
     "A list containing only names",
     "A list of addresses",
     "Special care-required personal information",
     "A list of telephone numbers"
    ],
    "answer": 2,
    "explanation": "Special care-required personal information cannot be provided through opt-out (a procedure for providing data without consent on condition that provision stops at the individual's request). Neither can personal data that was acquired improperly, or data that was itself received through opt-out."
   },
   {
    "id": "PQ010",
    "section": "P1",
    "lesson_id": "PL03",
    "type": "multiple_choice",
    "question": "When you entrust the entry of personal data to an outside company, which is a correct duty of the entrusting business?",
    "choices": [
     "Exercising necessary and appropriate supervision over the contractor",
     "Doing nothing, because the contractor takes all responsibility after entrustment",
     "Signing employment contracts directly with all of the contractor's staff",
     "Always obtaining the consent of every individual to the entrustment"
    ],
    "answer": 0,
    "explanation": "Provision that accompanies entrustment is not provision to a \"third party\", so consent is not needed, but the entrusting business has a duty to supervise the contractor: choosing an appropriate contractor, signing a contract, and keeping track of how the data is handled."
   },
   {
    "id": "PQ011",
    "section": "P1",
    "lesson_id": "PL03",
    "type": "multiple_choice",
    "question": "Which leak of personal data must be reported to the Personal Information Protection Commission regardless of how many individuals are affected?",
    "choices": [
     "Telling someone in another department a name verbally within the company",
     "Sending an already published company brochure twice by mistake",
     "The release of a file containing only statistical information",
     "A leak caused by unauthorized access"
    ],
    "answer": 3,
    "explanation": "Reporting is required for leaks that (1) include special care-required personal information, (2) may cause financial damage, (3) may have been carried out for an improper purpose (such as unauthorized access), or (4) affect more than 1,000 individuals. Cases (1) to (3) apply regardless of the number."
   },
   {
    "id": "PQ012",
    "section": "P1",
    "lesson_id": "PL03",
    "type": "multiple_choice",
    "question": "What is the guideline for when to submit the \"preliminary report\" after learning of a leak that must be reported?",
    "choices": [
     "Exactly one year after learning of it",
     "Within roughly 3 to 5 days of learning of it",
     "After the whole investigation into the cause has finished",
     "At the next announcement of financial results"
    ],
    "answer": 1,
    "explanation": "The preliminary report is made promptly after learning of the incident. The guideline is roughly 3 to 5 days. Even if the cause is still unknown, you report what you know at that point."
   },
   {
    "id": "PQ013",
    "section": "P1",
    "lesson_id": "PL03",
    "type": "multiple_choice",
    "question": "After learning of a leak of personal data caused by unauthorized access, what is the deadline for the \"final report\"?",
    "choices": [
     "Within 7 days of learning of it",
     "Within 60 days of learning of it",
     "Within 180 days of learning of it",
     "There is no deadline"
    ],
    "answer": 1,
    "explanation": "The final report is due, as a rule, within 30 days of learning of the incident. For leaks that may have been carried out for an improper purpose (such as unauthorized access), it is within 60 days."
   },
   {
    "id": "PQ014",
    "section": "P1",
    "lesson_id": "PL05",
    "type": "multiple_choice",
    "question": "When an individual requests disclosure of retained personal data, which is correct about the method of disclosure?",
    "choices": [
     "Always tell them verbally at the business's counter",
     "The business can refuse freely without giving a reason",
     "Only data acquired within the past month can be disclosed",
     "As a rule, disclose it by the method the individual requested, such as providing an electronic record or a written document"
    ],
    "answer": 3,
    "explanation": "The individual can specify a method such as an electronic record or a written document. If that method is difficult, disclosure is made in writing. There are also cases where disclosure may be withheld, such as when it could harm the rights or interests of the individual or a third party."
   },
   {
    "id": "PQ015",
    "section": "P1",
    "lesson_id": "PL06",
    "type": "multiple_choice",
    "question": "Which correctly describes \"pseudonymously processed information\" and \"anonymously processed information\"?",
    "choices": [
     "The former is processed so that a person cannot be identified unless it is matched with other information; the latter so that a person cannot be identified and the original information cannot be restored",
     "Both are the same: information in which only the name has been encrypted",
     "Pseudonymously processed information can be freely sold to anyone",
     "Anonymously processed information is meant to be restored to the original personal information for use"
    ],
    "answer": 0,
    "explanation": "Pseudonymously processed information is mainly for analysis inside a business, and providing it to third parties is prohibited as a rule. Anonymously processed information can be provided to third parties without consent if duties such as public announcement are observed."
   },
   {
    "id": "PQ016",
    "section": "P1",
    "lesson_id": "PL06",
    "type": "multiple_choice",
    "question": "Which is correct about \"personally referable information\", such as website browsing history, which cannot identify a specific person by itself?",
    "choices": [
     "Because it is not personal information, it can be provided freely in any case",
     "It is another name for special care-required personal information",
     "If the recipient is expected to acquire it as personal data, it must not, as a rule, be provided without confirming that the individual's consent has been obtained",
     "It refers to information about companies"
    ],
    "answer": 2,
    "explanation": "Browsing history collected through cookies and the like may not identify a person on the provider's side, but can become personal data when the recipient links it to information it holds. That is why you must confirm that the recipient has the individual's consent."
   },
   {
    "id": "PQ017",
    "section": "P2",
    "lesson_id": "PL07",
    "type": "multiple_choice",
    "question": "In which case may a private company use its employees' Individual Numbers (My Number)?",
    "choices": [
     "Managing attendance, in place of an employee number",
     "Managing participants in company events",
     "Tax and social insurance procedures set by law, such as preparing withholding tax slips",
     "Adding up sales results"
    ],
    "answer": 2,
    "explanation": "Individual Numbers can be used only for the purposes set by the My Number Act, such as social security, tax and disaster response. They cannot be used in place of employee numbers."
   },
   {
    "id": "PQ018",
    "section": "P2",
    "lesson_id": "PL07",
    "type": "multiple_choice",
    "question": "Which is correct about using an Individual Number beyond its purpose when the individual has consented?",
    "choices": [
     "Apart from the exceptions allowed by the My Number Act, it must not be used even with consent",
     "It can be used freely if the individual consents",
     "It can be used for sales activities if consent is obtained in writing",
     "If it is only used inside the company, not even consent is needed"
    ],
    "answer": 0,
    "explanation": "Unlike the Act on the Protection of Personal Information, the My Number Act does not, as a rule, allow use beyond the set scope even with the individual's consent. This is a major difference between the two laws."
   },
   {
    "id": "PQ019",
    "section": "P2",
    "lesson_id": "PL07",
    "type": "multiple_choice",
    "question": "What must a company do when it receives an Individual Number from an employee?",
    "choices": [
     "Interview all of the employee's family members",
     "Post the Individual Number on the company notice board",
     "Notify the police",
     "Verify that the number is correct and that the person providing it is its rightful holder (identity verification)"
    ],
    "answer": 3,
    "explanation": "To prevent impersonation, the My Number Act requires checking both the number and the person's identity. With an Individual Number Card, one card is enough for both."
   },
   {
    "id": "PQ020",
    "section": "P2",
    "lesson_id": "PL07",
    "type": "multiple_choice",
    "question": "The work requiring an Individual Number is finished, and the legal retention period for the documents has also passed. What is the correct way to handle the number?",
    "choices": [
     "Keep it as it is because it may be used in the future",
     "Dispose of or delete it as soon as possible, in a way that cannot be restored",
     "Use it for another purpose with the individual's consent",
     "Transfer it to an affiliated company"
    ],
    "answer": 1,
    "explanation": "An Individual Number that is no longer needed and whose retention period has passed must be disposed of or deleted as soon as possible. If the number is masked or deleted so that it cannot be restored, the rest of the document can still be kept."
   },
   {
    "id": "PQ021",
    "section": "P2",
    "lesson_id": "PL07",
    "type": "multiple_choice",
    "question": "A company entrusted with work involving Individual Numbers wants to subcontract it to another company. Which condition is correct?",
    "choices": [
     "Telling them the subcontractor's name after the work is finished",
     "Obtaining permission from the original entrusting party",
     "There are no particular conditions",
     "Subcontracting is completely prohibited in every case"
    ],
    "answer": 1,
    "explanation": "Under the My Number Act, subcontracting requires the permission of the original entrusting party. Subcontracting further down the chain also requires the original party's permission."
   },
   {
    "id": "PQ022",
    "section": "P2",
    "lesson_id": "PL07",
    "type": "multiple_choice",
    "question": "Which correctly describes a \"Corporate Number\"?",
    "choices": [
     "Like an Individual Number, its use is strictly limited",
     "A 12-digit number given to the company president personally",
     "A number that must not be told to business partners",
     "A 13-digit number held by companies and other corporations, which is published and can be freely used by anyone"
    ],
    "answer": 3,
    "explanation": "A Corporate Number has 13 digits, is published on the National Tax Agency's site and has no limits on its use. An Individual Number (12 digits) is strictly limited in use and is handled very differently."
   },
   {
    "id": "PQ023",
    "section": "P3",
    "lesson_id": "PL08",
    "type": "multiple_choice",
    "question": "Which of these is an \"organizational security control measure\"?",
    "choices": [
     "Appointing a person responsible for handling personal data and setting up a reporting structure for leaks",
     "Encrypting the data on a server",
     "Locking the document storage cabinet",
     "Training employees"
    ],
    "answer": 0,
    "explanation": "Organizational measures include setting up a structure, operating according to the rules, checking how data is handled, preparing to respond to leaks, and reviewing. Encryption is technical, locking is physical and training is human."
   },
   {
    "id": "PQ024",
    "section": "P3",
    "lesson_id": "PL08",
    "type": "multiple_choice",
    "question": "Which of these is a \"human security control measure\"?",
    "choices": [
     "Installing a firewall",
     "Installing surveillance cameras",
     "Giving workers regular education and training on handling personal data",
     "Keeping a register of how personal data is handled"
    ],
    "answer": 2,
    "explanation": "Human measures include educating workers and including confidentiality matters in the work rules. \"Workers\" covers not only full-time employees but also part-timers, dispatched staff and directors."
   },
   {
    "id": "PQ025",
    "section": "P3",
    "lesson_id": "PL09",
    "type": "multiple_choice",
    "question": "Which of these is a \"physical security control measure\"?",
    "choices": [
     "Checking the IDs of people who access a system",
     "Writing rules for handling personal data",
     "Controlling entry to areas where personal data is handled and preventing theft of documents and equipment",
     "Having people submit a written confidentiality pledge"
    ],
    "answer": 2,
    "explanation": "Physical measures include managing the areas where data is handled, preventing theft of equipment and electronic media, preventing leaks while carrying them, and deleting data and disposing of equipment."
   },
   {
    "id": "PQ026",
    "section": "P3",
    "lesson_id": "PL10",
    "type": "multiple_choice",
    "question": "Which of these is a \"technical security control measure\"?",
    "choices": [
     "Limiting the range of personal data each person in charge can access, and preventing unauthorized access from outside",
     "Appointing a person responsible for personal information",
     "Having visitors wear entry passes",
     "Shredding documents"
    ],
    "answer": 0,
    "explanation": "Technical measures are access control, identification and authentication of people who access data, prevention of unauthorized access from outside, and prevention of leaks when information systems are used."
   },
   {
    "id": "PQ027",
    "section": "P3",
    "lesson_id": "PL09",
    "type": "multiple_choice",
    "question": "What is the most appropriate way to dispose of a PC containing personal data?",
    "choices": [
     "Move the files to the recycle bin and empty it",
     "Throw it away as it is, because it cannot be read unless it is turned on",
     "Change the password and sell it second-hand",
     "Erase the data with dedicated software or physically destroy the storage device, and keep a record of the disposal"
    ],
    "answer": 3,
    "explanation": "Data may still be recoverable after merely emptying the recycle bin or doing an ordinary format. Erase it in a way that cannot be restored, and if you entrust disposal to a contractor, confirm it with a certificate or the like."
   },
   {
    "id": "PQ028",
    "section": "P3",
    "lesson_id": "PL09",
    "type": "multiple_choice",
    "question": "Which pair of measures prevents personal information from being seen on desk documents or a screen when you leave your seat?",
    "choices": [
     "Firewall and VPN",
     "Clear desk and clear screen",
     "Backup and UPS",
     "SPF and DKIM"
    ],
    "answer": 1,
    "explanation": "Clear desk means not leaving documents or media on the desk. Clear screen means locking the screen when you leave, for example, so that its contents cannot be seen."
   },
   {
    "id": "PQ029",
    "section": "P3",
    "lesson_id": "PL09",
    "type": "multiple_choice",
    "question": "What do you call entering a room where personal data is handled by following an authorized person in without being authenticated?",
    "choices": [
     "Email spoofing",
     "Tailgating",
     "Brute-force attack",
     "Trashing (dumpster diving)"
    ],
    "answer": 1,
    "explanation": "Tailgating leaves no entry record and can let intruders in. It is prevented by strictly authenticating one person at a time, gates that let only one person through, anti-passback and so on."
   },
   {
    "id": "PQ030",
    "section": "P3",
    "lesson_id": "PL08",
    "type": "multiple_choice",
    "question": "What is the most appropriate first step for finding risks in how personal data is handled?",
    "choices": [
     "Buy expensive security products",
     "Dispose of all personal information immediately",
     "Wait and see until an incident happens",
     "Identify the personal information the organization holds and list it in a register"
    ],
    "answer": 3,
    "explanation": "Without knowing where, what kind and how much personal information you have, you can neither analyze risks nor take measures. Identify risks along the flow from acquisition to disposal."
   },
   {
    "id": "PQ031",
    "section": "P3",
    "lesson_id": "PL10",
    "type": "multiple_choice",
    "question": "What is the most appropriate measure against employees improperly taking personal data out?",
    "choices": [
     "Keep access rights to the minimum necessary, and record and regularly check operation logs",
     "Take no measures, because employees are trusted",
     "Have everyone use the same ID",
     "Allow free use of USB memory sticks"
    ],
    "answer": 0,
    "explanation": "Effective measures against insider wrongdoing include minimizing rights, collecting and monitoring logs, restricting storage media, and deterrence by letting people know they are monitored. With a shared ID, you cannot tell who did what."
   },
   {
    "id": "PQ032",
    "section": "P3",
    "lesson_id": "PL10",
    "type": "multiple_choice",
    "question": "You sent an email newsletter to 1,200 customers with everyone's address in the CC field by mistake. What is the most appropriate response?",
    "choices": [
     "Do nothing, because the recipients may not notice",
     "Delete the sent email from your own screen and leave it at that",
     "Report it at once to the person responsible in the company, check the extent of the impact, report to the Personal Information Protection Commission and notify the individuals",
     "Send an apology email with everyone in the CC field again"
    ],
    "answer": 2,
    "explanation": "A leak of personal data affecting more than 1,000 individuals must be reported, and the individuals notified. Report internally first and stop the damage from spreading. For bulk mail, use BCC or a mailing system and have more than one person check before sending."
   },
   {
    "id": "PQ033",
    "section": "P3",
    "lesson_id": "PL10",
    "type": "multiple_choice",
    "question": "What is the most appropriate measure against leaks of personal data when taking a laptop outside the company?",
    "choices": [
     "Attach a note with the password so that it is easy to find",
     "Leave the screen lock turned off",
     "Encrypt the whole storage device, record that it was taken out, and include only the data needed",
     "Include all customers' data just in case"
    ],
    "answer": 2,
    "explanation": "With encryption, the contents are hard to read even if the laptop is lost or stolen. Personal data protected by advanced encryption or other measures needed to protect individuals' rights and interests is excluded from the leak reporting requirement."
   },
   {
    "id": "PQ034",
    "section": "P3",
    "lesson_id": "PL08",
    "type": "multiple_choice",
    "question": "Which best describes an \"audit\" carried out to keep improving the protection of personal information?",
    "choices": [
     "Someone independent of the audited department checks whether operations follow the rules, leading to improvements",
     "It is carried out only to find and punish employees who caused problems",
     "Once it has been done, it never needs to be done again",
     "The person in charge in the audited department checks only their own work"
    ],
    "answer": 0,
    "explanation": "To be fair, an audit is carried out by someone independent of the department being audited. It corresponds to Check in Plan-Do-Check-Act, and its results lead to a review."
   },
   {
    "id": "PQ035",
    "section": "P1",
    "lesson_id": "PL01",
    "type": "multiple_choice",
    "question": "Which correctly describes a \"personal information handling business operator\"?",
    "choices": [
     "Anyone who uses a personal information database for a business, regardless of the number of people or whether it is for profit",
     "Only companies that handle the personal information of more than 5,000 people",
     "Only stock companies; non-profits and neighborhood associations are not included",
     "Only companies registered with the Personal Information Protection Commission"
    ],
    "answer": 0,
    "explanation": "Operators handling few people's data used to be exempt, but now the law applies regardless of the number. Non-profits, neighborhood associations and sole proprietors are included."
   },
   {
    "id": "PQ036",
    "section": "P1",
    "lesson_id": "PL01",
    "type": "multiple_choice",
    "question": "Which correctly describes \"personal data\"?",
    "choices": [
     "A term only for personal information written on paper",
     "A term only for encrypted personal information",
     "Data recording a company's sales and the like",
     "Personal information that makes up a personal information database"
    ],
    "answer": 3,
    "explanation": "A collection organized so that specific people can be searched for, such as a customer list, is a \"personal information database\", and the personal information in it is \"personal data\". Paper lists count too if they are organized for easy searching."
   },
   {
    "id": "PQ037",
    "section": "P1",
    "lesson_id": "PL01",
    "type": "multiple_choice",
    "question": "What do you call personal data that a business has the authority to disclose, correct or stop using?",
    "choices": [
     "Statistical information",
     "Retained personal data",
     "Anonymously processed information",
     "Public information"
    ],
    "answer": 1,
    "explanation": "Retained personal data is subject to individuals' requests for disclosure, correction and so on. Data merely held on behalf of a client, without that authority, does not count."
   },
   {
    "id": "PQ038",
    "section": "P1",
    "lesson_id": "PL02",
    "type": "multiple_choice",
    "question": "Which of these violates the rule on \"proper acquisition\" of personal information?",
    "choices": [
     "Writing the purpose of use on an application form and having it filled in",
     "Receiving a business card from the person",
     "Hiding the real purpose and getting personal information by stating a false one",
     "Seeing contact details the person has published and making necessary business contact"
    ],
    "answer": 2,
    "explanation": "Acquisition by deceit or other improper means is prohibited. Examples are getting information by lying about the purpose, or buying a list knowing that it was obtained improperly."
   },
   {
    "id": "PQ039",
    "section": "P1",
    "lesson_id": "PL02",
    "type": "multiple_choice",
    "question": "Which of these is \"inappropriate use\", prohibited by the Act?",
    "choices": [
     "Using it to ship products within the stated purpose",
     "Using it to calculate employees' pay",
     "Providing personal information to someone when you know it may be used for illegal acts",
     "Using it to answer an inquiry from the person"
    ],
    "answer": 2,
    "explanation": "Personal information must not be used in a way that may encourage or induce illegal or unjust acts."
   },
   {
    "id": "PQ040",
    "section": "P1",
    "lesson_id": "PL02",
    "type": "multiple_choice",
    "question": "In which case may personal information be used beyond the specified purpose without the individual's consent?",
    "choices": [
     "When responding, based on law, to an inquiry from the police for an investigation",
     "When using it to advertise a new product looks likely to raise sales",
     "When another department in the company asks for it",
     "When contacting the individual is troublesome"
    ],
    "answer": 0,
    "explanation": "Use beyond the purpose without consent is allowed when based on law. Other exceptions include cases where it is needed to protect a person's life, body or property and consent is difficult to obtain."
   },
   {
    "id": "PQ041",
    "section": "P1",
    "lesson_id": "PL03",
    "type": "multiple_choice",
    "question": "What should a business strive to do with personal data it no longer needs to use?",
    "choices": [
     "Keep all of it in case it is needed some day",
     "Erase it without delay",
     "Sell it to companies that want it",
     "Make it viewable by anyone in the company"
    ],
    "answer": 1,
    "explanation": "Keeping unneeded data makes the damage from a leak larger. Where the law sets a retention period, keep it for that period."
   },
   {
    "id": "PQ042",
    "section": "P1",
    "lesson_id": "PL03",
    "type": "multiple_choice",
    "question": "A leak subject to reporting has occurred, but you do not have contact details and it is difficult to notify the individuals. What is appropriate?",
    "choices": [
     "Do nothing, because they cannot be notified",
     "Do not report to the Personal Information Protection Commission either until contact details are found",
     "Publish the individuals' names and addresses on the internet to inform them",
     "Take alternative measures to protect their rights and interests, such as announcing the case and setting up an inquiry desk"
    ],
    "answer": 3,
    "explanation": "If notifying individuals is difficult, take alternative measures such as an announcement and a desk where people can check whether they are affected. Reporting to the Commission is still required separately."
   },
   {
    "id": "PQ043",
    "section": "P1",
    "lesson_id": "PL04",
    "type": "multiple_choice",
    "question": "Which case is not provision to a \"third party\" and does not need the individual's consent?",
    "choices": [
     "Entrusting a delivery company with address information, within the range needed, to deliver products",
     "Selling a customer list to a list broker",
     "Giving it to a friend's company to use for sales",
     "Giving it without reason to a parent company that is a separate legal entity"
    ],
    "answer": 0,
    "explanation": "Entrustment within the range needed for the purpose, business succession such as a merger, and joint use that meets the conditions are not provision to a \"third party\". With entrustment, you have a duty to supervise the contractor."
   },
   {
    "id": "PQ044",
    "section": "P1",
    "lesson_id": "PL04",
    "type": "multiple_choice",
    "question": "What procedure is needed to provide personal data to a third party through opt-out?",
    "choices": [
     "Post it on the company's internal notice board",
     "Telephone the individuals after providing the data",
     "No procedure is needed",
     "Notify individuals of the required matters or make them easily accessible in advance, and file with the Personal Information Protection Commission"
    ],
    "answer": 3,
    "explanation": "Opt-out requires filing with the Personal Information Protection Commission, which publishes what was filed. If an individual asks, provision must stop."
   },
   {
    "id": "PQ045",
    "section": "P1",
    "lesson_id": "PL04",
    "type": "multiple_choice",
    "question": "When obtaining consent to provide personal data to a third party in a foreign country, what information should be given to the individual?",
    "choices": [
     "The names of all the recipient's employees",
     "The name of the country and information about its system for protecting personal information",
     "Tourist information about the country",
     "Your own company's past sales"
    ],
    "answer": 1,
    "explanation": "When obtaining consent, give information such as the country's name, its system for protecting personal information and the protective measures the recipient takes, so that the individual can decide with an understanding of the risks."
   },
   {
    "id": "PQ046",
    "section": "P1",
    "lesson_id": "PL04",
    "type": "multiple_choice",
    "question": "In principle, how long must records made when providing personal data to a third party be kept?",
    "choices": [
     "One week",
     "Thirty years",
     "Three years",
     "They do not need to be kept"
    ],
    "answer": 2,
    "explanation": "As a rule, both the provider and the recipient make records and keep them for three years. There are exceptions with different periods, such as when a contract is used in place of a record."
   },
   {
    "id": "PQ047",
    "section": "P1",
    "lesson_id": "PL05",
    "type": "multiple_choice",
    "question": "An individual says \"the address you have registered is wrong, so please correct it\". What is the appropriate response?",
    "choices": [
     "Refuse, saying you do not accept address changes",
     "Sell all of the individual's data without investigating",
     "Make the necessary investigation without delay, correct it based on the result and notify the individual",
     "Deal with it together with others a year later"
    ],
    "answer": 2,
    "explanation": "If retained personal data is not factual, the individual can request correction, addition or deletion. Even if you decide not to correct it, you must notify the individual of that without delay."
   },
   {
    "id": "PQ048",
    "section": "P1",
    "lesson_id": "PL05",
    "type": "multiple_choice",
    "question": "In which case can an individual request that the use of retained personal data be stopped or the data erased?",
    "choices": [
     "When the business no longer needs to use the data",
     "When the business's opening hours change",
     "When the business's logo changes",
     "There is no case in which an individual can request this"
    ],
    "answer": 0,
    "explanation": "It can be requested for use beyond the purpose or improper acquisition, and also when the data is no longer needed, when a leak subject to reporting has occurred, or when the individual's rights or legitimate interests may be harmed."
   },
   {
    "id": "PQ049",
    "section": "P1",
    "lesson_id": "PL05",
    "type": "multiple_choice",
    "question": "If you charge a fee for disclosing retained personal data, which is the correct way to set it?",
    "choices": [
     "Make it as high as possible to reduce requests",
     "Set it within a range recognized as reasonable, taking actual costs into account",
     "Decide it according to the requester's income",
     "Charging a fee is prohibited by law"
    ],
    "answer": 1,
    "explanation": "You may charge a fee, but it must be within a reasonable range that takes actual costs into account. The amount must be made available to individuals."
   },
   {
    "id": "PQ050",
    "section": "P1",
    "lesson_id": "PL06",
    "type": "multiple_choice",
    "question": "What must a business that receives anonymously processed information not do?",
    "choices": [
     "Analyze statistical trends",
     "Use it as a reference for product development",
     "Take measures to manage it safely",
     "Match it with other information in order to identify the original person"
    ],
    "answer": 3,
    "explanation": "When handling anonymously or pseudonymously processed information, acts such as matching it with other information to identify the original person are prohibited."
   },
   {
    "id": "PQ051",
    "section": "P2",
    "lesson_id": "PL07",
    "type": "multiple_choice",
    "question": "What do you call personal information that contains an Individual Number (My Number)?",
    "choices": [
     "Specific personal information",
     "Anonymously processed information",
     "Corporate information",
     "Personally referable information"
    ],
    "answer": 0,
    "explanation": "Use, provision, collection and storage of specific personal information are restricted more strictly than for ordinary personal information."
   },
   {
    "id": "PQ052",
    "section": "P2",
    "lesson_id": "PL07",
    "type": "multiple_choice",
    "question": "A shop is shown an Individual Number Card to verify identity for a membership registration. What is appropriate?",
    "choices": [
     "Copy the Individual Number on the back and use it as the member number",
     "Register the Individual Number in the member list",
     "Keep the card for a month",
     "Check the name, address and so on on the front, and do not write down or copy the Individual Number on the back"
    ],
    "answer": 3,
    "explanation": "The front of the card can be used as proof of identity. However, except where the law allows, an Individual Number must not be collected or stored."
   },
   {
    "id": "PQ053",
    "section": "P2",
    "lesson_id": "PL07",
    "type": "multiple_choice",
    "question": "Which is correct about security control for Individual Numbers?",
    "choices": [
     "The Individual Numbers of deceased people may be freely published",
     "Not only the numbers of living people but also those of deceased people are covered",
     "Companies with few employees do not need security control",
     "Individual Numbers written on paper are not covered"
    ],
    "answer": 1,
    "explanation": "The My Number Act requires security control for Individual Numbers including those of deceased people. This differs from \"personal information\" under general privacy law, which is limited to living individuals."
   },
   {
    "id": "PQ054",
    "section": "P3",
    "lesson_id": "PL08",
    "type": "multiple_choice",
    "question": "Who is included in the \"workers\" a business must supervise?",
    "choices": [
     "Full-time employees only",
     "Only people within a year of joining",
     "Part-time and temporary staff, dispatched workers and directors, as well as full-time employees",
     "Only people in the privacy department"
    ],
    "answer": 2,
    "explanation": "\"Workers\" broadly means people who do the business's work under its direction and supervision. It is not decided only by whether there is an employment contract."
   },
   {
    "id": "PQ055",
    "section": "P3",
    "lesson_id": "PL08",
    "type": "multiple_choice",
    "question": "What is the most appropriate way to choose a company to entrust with personal data?",
    "choices": [
     "Choose the cheapest without looking at other conditions",
     "If it is an acquaintance's company, neither check nor sign a contract",
     "Confirm in advance that its security control meets the level your company requires",
     "Decide just by hearing the contractor's name"
    ],
    "answer": 2,
    "explanation": "Supervising a contractor requires choosing an appropriate one, a contract covering security control and subcontracting conditions, and regularly keeping track of how data is handled."
   },
   {
    "id": "PQ056",
    "section": "P3",
    "lesson_id": "PL09",
    "type": "multiple_choice",
    "question": "Which pair of measures is most appropriate for protecting data against disasters and power cuts?",
    "choices": [
     "Installing a UPS (uninterruptible power supply) and keeping backups in a distant place",
     "Clear desk and clear screen",
     "Privacy filters and cable locks",
     "Entry passes and a visitor book"
    ],
    "answer": 0,
    "explanation": "A UPS gives you time to shut equipment down safely in a power cut. If backups are kept only in the same building, they may be lost together in a fire or flood."
   },
   {
    "id": "PQ057",
    "section": "P3",
    "lesson_id": "PL09",
    "type": "multiple_choice",
    "question": "What is the most appropriate measure against leaks of personal information from copiers and multifunction printers?",
    "choices": [
     "Leave printouts in the tray until they are needed",
     "Print only after the user is verified, for example with an IC card, and collect the printouts at once",
     "Do not check the internal storage when returning or disposing of the machine",
     "Let anyone take away other people's printouts"
    ],
    "answer": 1,
    "explanation": "Forgotten or mixed-up printouts are a common cause of leaks. Multifunction printers have storage that can retain data, so it must also be erased when the machine is returned or disposed of."
   },
   {
    "id": "PQ058",
    "section": "P3",
    "lesson_id": "PL10",
    "type": "multiple_choice",
    "question": "Which is an appropriate way to manage IDs for a system that handles personal data?",
    "choices": [
     "Share one ID within a department",
     "Keep a departed person's ID for their successor",
     "Give everyone administrator rights",
     "Assign one ID per person, and change or suspend rights immediately when someone moves or leaves"
    ],
    "answer": 3,
    "explanation": "If an ID is shared, you cannot tell who performed an operation. IDs that are no longer used may be abused for unauthorized access."
   },
   {
    "id": "PQ059",
    "section": "P3",
    "lesson_id": "PL10",
    "type": "multiple_choice",
    "question": "Which is appropriate for the logs (operation records) of a system that handles personal data?",
    "choices": [
     "Record who handled which data and when, check the logs regularly, and store them so that they cannot be altered",
     "Just record them; there is no need to check them",
     "Delete them all every day to save space",
     "Let users freely rewrite their own logs"
    ],
    "answer": 0,
    "explanation": "Checking logs regularly lets you notice anomalies such as mass downloads early. If a leak occurs, they also help you investigate the extent of the impact."
   },
   {
    "id": "PQ060",
    "section": "P3",
    "lesson_id": "PL10",
    "type": "multiple_choice",
    "question": "What is the most appropriate measure against misdirected email when sending a file containing personal data outside the company?",
    "choices": [
     "When in a hurry, send it without checking",
     "Trust the auto-complete suggestions for recipients as they are",
     "If you send it to the wrong person, wait until they notice",
     "Check the recipient and attachments before sending, and also use a function that holds outgoing mail briefly"
    ],
    "answer": 3,
    "explanation": "Choosing a recipient with a similar name is a common mistake. With a hold function, you can cancel when you notice right after sending. Another way is to use a sharing service that lets you stop access later."
   }
  ]
 }
};
