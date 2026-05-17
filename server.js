const express = require('express');
const mongoose = require('mongoose');
const shortid = require('shortid');
const cors = require('cors');

const app = express();

app.use(express.json());
app.use(cors());

mongoose
	.connect(
		'mongodb+srv://adarsh:adarsh123@codealphacluster.hn1hlbh.mongodb.net/?appName=CodeAlphaCluster',
	)
	.then(() => console.log('MongoDB Connected'))
	.catch((err) => console.log(err));

const UrlSchema = new mongoose.Schema({
	originalUrl: String,
	shortCode: String,
});

const Url = mongoose.model('Url', UrlSchema);

app.post('/shorten', async (req, res) => {
	const { originalUrl } = req.body;

	const shortCode = shortid.generate();

	const newUrl = new Url({
		originalUrl,
		shortCode,
	});

	await newUrl.save();

	res.json({
		shortUrl: `http://localhost:5000/${shortCode}`,
	});
});

app.get('/:code', async (req, res) => {
	const url = await Url.findOne({
		shortCode: req.params.code,
	});

	if (url) {
		return res.redirect(url.originalUrl);
	}

	res.status(404).send('URL not found');
});

app.listen(5000, () => {
	console.log('Server running on port 5000');
});
