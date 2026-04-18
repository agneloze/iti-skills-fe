import express from 'express';
import cors from 'cors';
import * as xlsx from 'xlsx';
import path from 'path';
import * as fs from 'fs';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
const port = 3001;

app.use(cors());
app.use(express.json());

app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.url}`);
  next();
});

const DATA_FILE = path.join(__dirname, '..', '..', 'TS-PS5.csv');

interface SkillBadge {
  credential_id: string;
  student_id: string;
  student_name: string;
  trade: string;
  skill_domain: string;
  machine_name: string;
  competency_level: number;
  issue_date: string;
  tx_hash: string;
  sync_status: string;
}

const getSkills = (): SkillBadge[] => {
  try {
    if (!fs.existsSync(DATA_FILE)) {
        console.error(`ERROR: File not found at ${DATA_FILE}`);
        return [];
    }
    const workbook = xlsx.readFile(DATA_FILE);
    const sheet = workbook.Sheets[workbook.SheetNames[0]];
    const data = xlsx.utils.sheet_to_json(sheet) as SkillBadge[];
    return data;
  } catch (err) {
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
  const allSkills = getSkills();
  const studentSkills = allSkills.filter(s => String(s.student_id) === String(studentId));
  res.json(studentSkills);
});

app.listen(port, () => {
  console.log(`ITI Backend listening at http://127.0.0.1:${port}`);
});
