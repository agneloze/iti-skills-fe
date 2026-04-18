import express from 'express';
import cors from 'cors';
import * as xlsx from 'xlsx';
import path from 'path';
const app = express();
const port = 3001;
app.use(cors());
app.use(express.json());
const DATA_FILE = path.join(__dirname, '..', '..', 'TS-PS5.csv');
const getSkills = () => {
    try {
        console.log(`Reading data from: ${DATA_FILE}`);
        if (!require('fs').existsSync(DATA_FILE)) {
            console.error(`ERROR: File not found at ${DATA_FILE}`);
            return [];
        }
        const workbook = xlsx.readFile(DATA_FILE);
        const sheet = workbook.Sheets[workbook.SheetNames[0]];
        const data = xlsx.utils.sheet_to_json(sheet);
        console.log(`Successfully read ${data.length} skills from Excel.`);
        return data;
    }
    catch (err) {
        console.error('Error reading Excel file:', err);
        return [];
    }
};
app.get('/api/skills', (req, res) => {
    const skills = getSkills();
    res.json(skills);
});
app.get('/api/skills/:studentId', (req, res) => {
    const { studentId } = req.params;
    console.log(`Fetching skills for student: ${studentId}`);
    const allSkills = getSkills();
    const studentSkills = allSkills.filter(s => String(s.student_id) === String(studentId));
    console.log(`Found ${studentSkills.length} skills for student ${studentId}`);
    res.json(studentSkills);
});
app.get('/api/verify/:credentialId', (req, res) => {
    const { credentialId } = req.params;
    const allSkills = getSkills();
    const badge = allSkills.find(s => s.credential_id === credentialId);
    if (!badge) {
        return res.status(404).json({ error: 'Badge not found' });
    }
    // Simulate blockchain verification
    res.json({
        ...badge,
        blockchain_verified: true,
        network: 'Polygon Mainnet (Simulated)',
        verification_proof: `0x${badge.tx_hash}`
    });
});
app.listen(port, () => {
    console.log(`ITI Backend listening at http://localhost:${port}`);
});
