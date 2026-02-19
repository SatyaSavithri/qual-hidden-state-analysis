export default /** @type {import("../../src/schema").RawDataset} */ ({
    name: "acl-2026",
    title: "Physics Lab Online Conversations",
    data: {
        "Example": "mapped.json"
    },
    description: "The dataset comes from one of Physics Lab's online conversation groups. It contains 17 conversations from the first months (Oct-Nov 2017).",
    researchQuestion: "How did Physics Lab's online community emerge?",
    codingNotes: `"Designer" refer to people who designed and developed Physics Lab. Code through the lens of learning sciences, human-computer interaction, and participatory design.`,
    getSpeakerName: function (ID) {
        switch (ID) {
            case "3":
                return "Designer-1";
            case "8":
                return "Designer-2";
            default:
                return `User-${ID}`;
        }
    },
    getSpeakerNameForExample: function (ID) {
        switch (ID) {
            case "3":
            case "8":
                return "Designer";
            default:
                return `User`;
        }
    }
})