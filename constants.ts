
export const MOCK_TRANSCRIPT: { speaker: string; text: string }[] = [
    { speaker: "Clinician", text: "Good morning, Mr. Smith. Thanks for coming in. What seems to be the trouble today?" },
    { speaker: "Patient", text: "Morning, Doctor. It's my shoulder. I've had this nagging pain for about two weeks now." },
    { speaker: "Clinician", text: "I see. Can you describe the pain? Is it sharp, dull, aching?" },
    { speaker: "Patient",text: "It's more of a deep ache, especially when I try to lift my arm above my head." },
    { speaker: "Clinician", text: "Any specific incident that might have caused it? A fall, or maybe some heavy lifting?" },
    { speaker: "Patient", text: "Not really, it just sort of started on its own. It's worse in the mornings." },
    { speaker: "Clinician", text: "Okay. On a scale of 1 to 10, how would you rate the pain right now?" },
    { speaker: "Patient", text: "I'd say it's about a 4 right now, but it can get up to a 7 sometimes." },
    { speaker: "Clinician", text: "Alright, let's have a look. I'm just going to gently move your arm..." },
];

export const MOCK_REPORT = {
    presentingComplaints: "Nagging pain in the right shoulder persisting for 2 weeks.",
    hpi: "Patient reports deep aching pain in the right shoulder. Symptoms started insidiously 14 days ago. Pain is exacerbated by overhead lifting and is notably worse in the morning. Pain intensity ranges from 4/10 at baseline to 7/10 during activity. No history of acute trauma or falls.",
    pastMedicalHistory: "Non-contributory. No prior shoulder injuries reported.",
    familyMedicalHistory: "No significant history of musculoskeletal or rheumatological conditions.",
    socialHistory: "Working professional. Occasional desk-based work. Denies heavy manual labor.",
    observations: "On examination: Patient reports discomfort during passive abduction above 90 degrees. No visible swelling or bruising.",
    medication: "No current medications for this condition.",
    advices: "1. Rest from overhead activities for 1 week. 2. Apply warm compress in the morning to alleviate stiffness. 3. Follow up in 7 days if pain persists or worsens. 4. Consider OTC anti-inflammatories if tolerated."
};
