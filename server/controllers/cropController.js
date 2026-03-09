exports.addCrop = async (req, res) => { res.json({ msg: 'Crop added' }); };
exports.listCrops = async (req, res) => { res.json({ crops: [] }); };
exports.searchCrops = async (req, res) => { res.json({ results: [] }); };