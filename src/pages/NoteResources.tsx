import { useParams, useNavigate, useSearchParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

interface Resource {
  title: string;
  url: string;
}

type ResourceMap = Record<string, Resource[]>;

// --------------------------------------------------
// 2024-2025 EXISTING RESOURCES
// --------------------------------------------------

const notesResources2024: ResourceMap = {
  "6th-Std-Question-Papers": [
  // 1ST MID TERM
  { title: "6th First Midterm English", url: "/pdfs/6TH/1ST MID TERM/6th First Midterm English question paper.pdf" },
  { title: "6th First Midterm Maths", url: "/pdfs/6TH/1ST MID TERM/6th First Midterm Maths question paper.pdf" },
  { title: "6th First Midterm Science", url: "/pdfs/6TH/1ST MID TERM/6th First Midterm Science question paper.pdf" },
  { title: "6th First Midterm Social", url: "/pdfs/6TH/1ST MID TERM/6th First Midterm Social question paper.pdf" },
  { title: "6th First Midterm Tamil", url: "/pdfs/6TH/1ST MID TERM/6th First Midterm Tamil question paper.pdf" },

  // 1ST TERM
  { title: "6th First Term English", url: "/pdfs/6TH/1ST TERM/6th First Term English question paper.pdf" },
  { title: "6th First Term Maths", url: "/pdfs/6TH/1ST TERM/6th First Term Maths question paper.pdf" },
  { title: "6th First Term Science", url: "/pdfs/6TH/1ST TERM/6th First Term Science question paper.pdf" },
  { title: "6th First Term Social", url: "/pdfs/6TH/1ST TERM/6th First Term Social question paper.pdf" },
  { title: "6th First Term Tamil", url: "/pdfs/6TH/1ST TERM/6th First Term Tamil question paper.pdf" },

  // 2ND MID TERM
  { title: "6th Second Midterm English", url: "/pdfs/6TH/2ND MID TERM/6th Second Midterm English question paper.pdf" },
  { title: "6th Second Midterm Maths", url: "/pdfs/6TH/2ND MID TERM/6th Second Midterm Maths question paper.pdf" },
  { title: "6th Second Midterm Science", url: "/pdfs/6TH/2ND MID TERM/6th Second Midterm Science question paper.pdf" },
  { title: "6th Second Midterm Social", url: "/pdfs/6TH/2ND MID TERM/6th Second Midterm Social question paper.pdf" },
  { title: "6th Second Midterm Tamil", url: "/pdfs/6TH/2ND MID TERM/6th Second Midterm Tamil question paper.pdf" },

  // 2ND TERM
  { title: "6th Second Term English", url: "/pdfs/6TH/2ND TERM/6th Second Assessment English question paper.pdf" },
  { title: "6th Second Term Maths", url: "/pdfs/6TH/2ND TERM/6th Second Assessment Maths question paper.pdf" },
  { title: "6th Second Term Science", url: "/pdfs/6TH/2ND TERM/6th Second Assessment Science question paper.pdf" },
  { title: "6th Second Term Social", url: "/pdfs/6TH/2ND TERM/6th Second Assessment Social question paper.pdf" },
  { title: "6th Second Term Tamil", url: "/pdfs/6TH/2ND TERM/6th Second Assessment Tamil question paper.pdf" },

  // 3RD MID TERM
  { title: "6th Third Midterm English", url: "/pdfs/6TH/3RD MID TERM/6th Third Midterm English question paper.pdf" },
  { title: "6th Third Midterm Maths", url: "/pdfs/6TH/3RD MID TERM/6th Third Midterm Maths question paper.pdf" },
  { title: "6th Third Midterm Science", url: "/pdfs/6TH/3RD MID TERM/6th Third Midterm Science question paper.pdf" },
  { title: "6th Third Midterm Social", url: "/pdfs/6TH/3RD MID TERM/6th Third Midterm Social question paper.pdf" },
  { title: "6th Third Midterm Tamil", url: "/pdfs/6TH/3RD MID TERM/6th Third Midterm Tamil question paper.pdf" },

  // 3RD TERM
  { title: "6th Third Term English", url: "/pdfs/6TH/3RD TERM/6th ENGLISH Third Term Question Paper.pdf" },
  { title: "6th Third Term Maths", url: "/pdfs/6TH/3RD TERM/6th MATHS Third Term Question Paper.pdf" },
  { title: "6th Third Term Science", url: "/pdfs/6TH/3RD TERM/6th SCIENCE Third Term Question Paper.pdf" },
  { title: "6th Third Term Social", url: "/pdfs/6TH/3RD TERM/6th Social Third Term Question Paper.pdf" },
  { title: "6th Third Term Tamil", url: "/pdfs/6TH/3RD TERM/6th தமிழ் Third Term Question Paper.pdf" },
],

"7th-Std-Question-Papers": [
  // 1ST MID TERM
  { title: "7th First Midterm English", url: "/pdfs/7TH/1ST MID TERM/7th First Midterm English question paper.pdf" },
  { title: "7th First Midterm Maths", url: "/pdfs/7TH/1ST MID TERM/7th First Midterm MATHS question paper.pdf" },
  { title: "7th First Midterm Science", url: "/pdfs/7TH/1ST MID TERM/7th First Midterm SCIENCE question paper.pdf" },
  { title: "7th First Midterm Social", url: "/pdfs/7TH/1ST MID TERM/7th First Midterm SOCIAL question paper.pdf" },
  { title: "7th First Midterm Tamil", url: "/pdfs/7TH/1ST MID TERM/7th First Midterm TAMIL question paper.pdf" },

  // 1ST TERM
  { title: "7th First Term English", url: "/pdfs/7TH/1ST TERM/7th First Assessment ENGLISH question paper.pdf" },
  { title: "7th First Term Maths", url: "/pdfs/7TH/1ST TERM/7th First Assessment MATHS question paper.pdf" },
  { title: "7th First Term Science", url: "/pdfs/7TH/1ST TERM/7th First Assessment SCIENCE question paper.pdf" },
  { title: "7th First Term Social", url: "/pdfs/7TH/1ST TERM/7th First Assessment SOCIAL question paper.pdf" },
  { title: "7th First Term Tamil", url: "/pdfs/7TH/1ST TERM/7th First Assessment TAMIL question paper.pdf" },

  // 2ND MID TERM
  { title: "7th Second Midterm English", url: "/pdfs/7TH/2ND MID TERM/7th Second Mid term ENGLISH question paper.pdf" },
  { title: "7th Second Midterm Maths", url: "/pdfs/7TH/2ND MID TERM/7th Second Mid term MATHS question paper.pdf" },
  { title: "7th Second Midterm Science", url: "/pdfs/7TH/2ND MID TERM/7th Second Mid term SCIENCE question paper.pdf" },
  { title: "7th Second Midterm Social", url: "/pdfs/7TH/2ND MID TERM/7th Second Mid term SOCIAL question paper.pdf" },
  { title: "7th Second Midterm Tamil", url: "/pdfs/7TH/2ND MID TERM/7th Second Mid term TAMIL question paper.pdf" },

  // 2ND TERM
  { title: "7th Second Term English", url: "/pdfs/7TH/2ND TERM/7th Second Assessment ENGLISH question paper.pdf" },
  { title: "7th Second Term Maths", url: "/pdfs/7TH/2ND TERM/7th Second Assessment MATHS question paper.pdf" },
  { title: "7th Second Term Science", url: "/pdfs/7TH/2ND TERM/7th Second Assessment SCIENCE question paper.pdf" },
  { title: "7th Second Term Social", url: "/pdfs/7TH/2ND TERM/7th Second Assessment SOCIAL question paper.pdf" },
  { title: "7th Second Term Tamil", url: "/pdfs/7TH/2ND TERM/7th Second Assessment TAMIL question paper.pdf" },

  // 3RD MID TERM
  { title: "7th Third Midterm English", url: "/pdfs/7TH/3RD MID TERM/7th Third Midterm ENGLISH question paper.pdf" },
  { title: "7th Third Midterm Maths", url: "/pdfs/7TH/3RD MID TERM/7th Third Midterm MATHS question paper.pdf" },
  { title: "7th Third Midterm Science", url: "/pdfs/7TH/3RD MID TERM/7th Third Midterm SCIENCE question paper.pdf" },
  { title: "7th Third Midterm Social", url: "/pdfs/7TH/3RD MID TERM/7th Third Midterm SOCIAL question paper.pdf" },
  { title: "7th Third Midterm Tamil", url: "/pdfs/7TH/3RD MID TERM/7th Third Midterm TAMIL question paper.pdf" },

  // 3RD TERM
  { title: "7th Third Term English", url: "/pdfs/7TH/3RD TERM/7th Social English Third Term Question Paper.pdf" },
  { title: "7th Third Term Maths", url: "/pdfs/7TH/3RD TERM/7th Social Maths Third Term Question Paper.pdf" },
  { title: "7th Third Term Social Science", url: "/pdfs/7TH/3RD TERM/7th Social Social Science Third Term Question Paper.pdf" },
  { title: "7th Third Term Tamil", url: "/pdfs/7TH/3RD TERM/7th Social Tamil Third Term Question Paper.pdf" },
],

"8th-Std-Question-Papers": [
  // 1ST MID TERM
  { title: "8th First Midterm English", url: "/pdfs/8TH/1ST MID TERM/8th English First Mid term question paper.pdf" },
  { title: "8th First Midterm Maths", url: "/pdfs/8TH/1ST MID TERM/8th Maths First Mid term question paper.pdf" },
  { title: "8th First Midterm Science", url: "/pdfs/8TH/1ST MID TERM/8th SCIENCE First Mid term question paper.pdf" },
  { title: "8th First Midterm Social", url: "/pdfs/8TH/1ST MID TERM/8th SOCIAL First Mid term question paper.pdf" },
  { title: "8th First Midterm Tamil", url: "/pdfs/8TH/1ST MID TERM/8th TAMIL First Mid term question paper.pdf" },

  // 2ND MID TERM
  { title: "8th Second Midterm English", url: "/pdfs/8TH/2ND MID TERM/8th Second Mid term English question paper.pdf" },
  { title: "8th Second Midterm Maths", url: "/pdfs/8TH/2ND MID TERM/8th Second Mid term Maths question paper.pdf" },
  { title: "8th Second Midterm Science", url: "/pdfs/8TH/2ND MID TERM/8th Second Mid term Science question paper.pdf" },
  { title: "8th Second Midterm Social", url: "/pdfs/8TH/2ND MID TERM/8th Second Mid term SOCIAL question paper.pdf" },
  { title: "8th Second Midterm Tamil", url: "/pdfs/8TH/2ND MID TERM/8th Second Mid term TAMIL question paper.pdf" },

  // 3RD MID TERM
  { title: "8th Third Midterm English", url: "/pdfs/8TH/3RD MID TERM/8th ENGLISH 3rd mid term 2025.pdf" },
  { title: "8th Third Midterm Maths", url: "/pdfs/8TH/3RD MID TERM/8th MATHS 3rd mid term 2025.pdf" },
  { title: "8th Third Midterm Science", url: "/pdfs/8TH/3RD MID TERM/8th SCIENCE 3rd mid term 2025.pdf" },
  { title: "8th Third Midterm Social", url: "/pdfs/8TH/3RD MID TERM/8th SOCIAL 3rd mid term 2025.pdf" },
  { title: "8th Third Midterm Tamil", url: "/pdfs/8TH/3RD MID TERM/8th TAMIL 3rd mid term 2025.pdf" },

  // ANNUAL EXAM
  { title: "8th Annual Exam English", url: "/pdfs/8TH/ANNUAL EXAM/8th annual exam ENGLISH 2024-2025.pdf" },
  { title: "8th Annual Exam Maths", url: "/pdfs/8TH/ANNUAL EXAM/8th annual exam MATHS 2024-2025.pdf" },
  { title: "8th Annual Exam Science", url: "/pdfs/8TH/ANNUAL EXAM/8th annual exam SCIENCE 2024-2025.pdf" },
  { title: "8th Annual Exam Social", url: "/pdfs/8TH/ANNUAL EXAM/8th annual exam SOCIAL 2024-2025.pdf" },
  { title: "8th Annual Exam Tamil", url: "/pdfs/8TH/ANNUAL EXAM/8th annual exam TAMIL 2024-2025.pdf" },

  // HALF YEARLY
  { title: "8th Half Yearly English", url: "/pdfs/8TH/HALF YEARLY/8th Half yearly exam ENGLISH question paper.pdf" },
  { title: "8th Half Yearly Maths", url: "/pdfs/8TH/HALF YEARLY/8th Half yearly exam MATHS question paper.pdf" },
  { title: "8th Half Yearly Science", url: "/pdfs/8TH/HALF YEARLY/8th Half yearly exam SCIENCE question paper.pdf" },
  { title: "8th Half Yearly Social", url: "/pdfs/8TH/HALF YEARLY/8th Half yearly exam SOCIAL question paper.pdf" },
  { title: "8th Half Yearly Tamil", url: "/pdfs/8TH/HALF YEARLY/8th Half yearly exam TAMIL question paper.pdf" },

  // QUARTERLY
  { title: "8th Quarterly English", url: "/pdfs/8TH/QUATERLY/8th Quarterly ENGLISH question paper 2024 -2025.pdf" },
  { title: "8th Quarterly Maths", url: "/pdfs/8TH/QUATERLY/8th Quarterly MATHS question paper 2024 -2025.pdf" },
  { title: "8th Quarterly Science", url: "/pdfs/8TH/QUATERLY/8th Quarterly SCIENCE question paper 2024 -2025.pdf" },
  { title: "8th Quarterly Social", url: "/pdfs/8TH/QUATERLY/8th Quarterly SOCIAL question paper 2024 -2025.pdf" },
  { title: "8th Quarterly Tamil", url: "/pdfs/8TH/QUATERLY/8th Quarterly TAMIL question paper 2024 -2025.pdf" },
],
"9th-Std-Question-Papers": [
  // 1ST MID TERM
  { title: "9th English First Midterm", url: "/pdfs/9TH/1ST MID TERM/9th English First Midterm 2024-2025.pdf" },
  { title: "9th Maths First Midterm", url: "/pdfs/9TH/1ST MID TERM/9th Maths First Midterm 2024-2025.pdf" },
  { title: "9th Science First Midterm", url: "/pdfs/9TH/1ST MID TERM/9th Science First Midterm 2024-2025.pdf" },
  { title: "9th Social First Midterm", url: "/pdfs/9TH/1ST MID TERM/9th Social First Midterm 2024-2025.pdf" },
  { title: "9th Tamil First Midterm", url: "/pdfs/9TH/1ST MID TERM/9th Tamil First Midterm 2024-2025.pdf" },

  // 2ND MID TERM
  { title: "9th English Second Midterm", url: "/pdfs/9TH/2ND MID TERM/9th English Second Midterm 2024_2025.pdf" },
  { title: "9th Maths Second Midterm", url: "/pdfs/9TH/2ND MID TERM/9th Maths Second Midterm 2024_2025.pdf" },
  { title: "9th Science Second Midterm", url: "/pdfs/9TH/2ND MID TERM/9th Science Second Midterm 2024_2025.pdf" },
  { title: "9th Social Second Midterm", url: "/pdfs/9TH/2ND MID TERM/9th Social Second Midterm 2024_2025.pdf" },
  { title: "9th Tamil Second Midterm", url: "/pdfs/9TH/2ND MID TERM/9th Tamil Second Midterm 2024_2025.pdf" },

  // 3RD MID TERM
  { title: "9th English Third Midterm", url: "/pdfs/9TH/3RD MID TERM/9th English 3rd Midterm question paper.pdf" },
  { title: "9th Maths Third Midterm", url: "/pdfs/9TH/3RD MID TERM/9th Maths 3rd Midterm question paper.pdf" },
  { title: "9th Science Third Midterm", url: "/pdfs/9TH/3RD MID TERM/9th Science 3rd Midterm question paper.pdf" },
  { title: "9th Social Third Midterm", url: "/pdfs/9TH/3RD MID TERM/9th Social 3rd Midterm question paper.pdf" },
  { title: "9th Tamil Third Midterm", url: "/pdfs/9TH/3RD MID TERM/9th Tamil 3rd Midterm question paper.pdf" },

  // QUARTERLY
  { title: "9th English Quarterly", url: "/pdfs/9TH/QUATERLY/9th English Quarterly Question Paper.pdf" },
  { title: "9th Maths Quarterly", url: "/pdfs/9TH/QUATERLY/9th Mathamatics Quarterly 2024_2025.pdf" },
  { title: "9th Science Quarterly", url: "/pdfs/9TH/QUATERLY/9th Science Quarterly Question Paper.pdf" },
  { title: "9th Social Quarterly", url: "/pdfs/9TH/QUATERLY/9th Social Science Quarterly 2024_2025.pdf" },
  { title: "9th Tamil Quarterly", url: "/pdfs/9TH/QUATERLY/9th Tamil Quarterly Question Paper.pdf" },

  // HALF YEARLY
  { title: "9th English Half Yearly", url: "/pdfs/9TH/HALF YEARLY/9th Half Year2024_2025 English.pdf" },
  { title: "9th Maths Half Yearly", url: "/pdfs/9TH/HALF YEARLY/9th Half Year2024_2025 Maths.pdf" },
  { title: "9th Science Half Yearly", url: "/pdfs/9TH/HALF YEARLY/9th Half Year2024_2025 Science.pdf" },
  { title: "9th Social Half Yearly", url: "/pdfs/9TH/HALF YEARLY/9th Half Year2024_2025 Social.pdf" },
  { title: "9th Tamil Half Yearly", url: "/pdfs/9TH/HALF YEARLY/9th Half Year2024_2025 Tamil.pdf" },

  // ANNUAL
  { title: "9th English Annual", url: "/pdfs/9TH/ANNUAL EXAM/9th English Annual Question Paper 24-25.pdf" },
  { title: "9th Maths Annual", url: "/pdfs/9TH/ANNUAL EXAM/9th Maths Annual Question Paper 24-25.pdf" },
  { title: "9th Science Annual", url: "/pdfs/9TH/ANNUAL EXAM/9th Science Annual Question Paper 24-25.pdf" },
  { title: "9th Social Annual", url: "/pdfs/9TH/ANNUAL EXAM/9th Social Annual Question Paper 24-25.pdf" },
  { title: "9th Tamil Annual", url: "/pdfs/9TH/ANNUAL EXAM/9th தமிழ் Annual Question Paper 24-25.pdf" }
],
"10th-Std-Question-Papers": [
  // 1ST REVISION
  { title: "10th First Revision English", url: "/pdfs/10TH/1ST REV/10th First Revision English Question paper.pdf" },
  { title: "10th First Revision Maths", url: "/pdfs/10TH/1ST REV/10th First Revision Maths question paper.pdf" },
  { title: "10th First Revision Science", url: "/pdfs/10TH/1ST REV/10th First Revision Science question paper.pdf" },
  { title: "10th First Revision Social", url: "/pdfs/10TH/1ST REV/10th First Revision Social question paper.pdf" },
  { title: "10th First Revision Tamil", url: "/pdfs/10TH/1ST REV/10th First Revision தமிழ் Question paper.pdf" },

  // 2ND REVISION
  { title: "10th Second Revision English", url: "/pdfs/10TH/2ND REV/10th Second Revision English question paper.pdf" },
  { title: "10th Second Revision Maths", url: "/pdfs/10TH/2ND REV/10th Second Revision Maths question paper.pdf" },
  { title: "10th Second Revision Science", url: "/pdfs/10TH/2ND REV/10th Second Revision Science question paper.pdf" },
  { title: "10th Second Revision Social", url: "/pdfs/10TH/2ND REV/10th Second Revision Social Science question paper.pdf" },
  { title: "10th Second Revision Tamil", url: "/pdfs/10TH/2ND REV/10th Second Revision தமிழ் question paper.pdf" },

  // HALF YEARLY
  { title: "10th Half Yearly English", url: "/pdfs/10TH/HALF YEARLY/10th Half Yearly English Question paper.pdf" },
  { title: "10th Half Yearly Maths", url: "/pdfs/10TH/HALF YEARLY/10th Half Yearly Maths Question paper.pdf" },
  { title: "10th Half Yearly Science", url: "/pdfs/10TH/HALF YEARLY/10th Half Yearly Science Question paper.pdf" },
  { title: "10th Half Yearly Social", url: "/pdfs/10TH/HALF YEARLY/10th Half Yearly Social Question paper.pdf" },
  { title: "10th Half Yearly Tamil", url: "/pdfs/10TH/HALF YEARLY/10th Half Yearly தமிழ் Question paper.pdf" },

  // PUBLIC EXAM
  { title: "10th Public Exam English", url: "/pdfs/10TH/PUBLIC EXAM/10th English Public Question paper 24-25.pdf" },
  { title: "10th Public Exam Maths", url: "/pdfs/10TH/PUBLIC EXAM/10th Maths Public Question paper 24-25.pdf" },
  { title: "10th Public Exam Science", url: "/pdfs/10TH/PUBLIC EXAM/10th Science Public Question paper 24-25.pdf" },
  { title: "10th Public Exam Social", url: "/pdfs/10TH/PUBLIC EXAM/10th Social Science Public Question paper 24-25.pdf" },
  { title: "10th Public Exam Tamil", url: "/pdfs/10TH/PUBLIC EXAM/10th தமிழ் Public Question paper 24-25.pdf" },

  // QUARTERLY
  { title: "10th Quarterly English", url: "/pdfs/10TH/QUATERLY/10th Quarterly English Question Paper.pdf" },
  { title: "10th Quarterly Maths", url: "/pdfs/10TH/QUATERLY/10th Quarterly Maths Question Paper.pdf" },
  { title: "10th Quarterly Science", url: "/pdfs/10TH/QUATERLY/10th Quarterly Science Question Paper.pdf" },
  { title: "10th Quarterly Social", url: "/pdfs/10TH/QUATERLY/10th Quarterly Social Question Paper.pdf" },
  { title: "10th Quarterly Tamil", url: "/pdfs/10TH/QUATERLY/10th Quarterly தமிழ் Question Paper.pdf" },

  // UNIT TEST 1
  { title: "10th Unit Test 1 English", url: "/pdfs/10TH/UNIT - 1/10th Unit test 1 English Question Paper.pdf" },
  { title: "10th Unit Test 1 Maths", url: "/pdfs/10TH/UNIT - 1/10th Unit test 1 Maths Question Paper.pdf" },
  { title: "10th Unit Test 1 Science", url: "/pdfs/10TH/UNIT - 1/10th Unit test 1 Science Question Paper.pdf" },
  { title: "10th Unit Test 1 Social", url: "/pdfs/10TH/UNIT - 1/10th Unit test 1 Social Question Paper.pdf" },
  { title: "10th Unit Test 1 Tamil", url: "/pdfs/10TH/UNIT - 1/10th Unit test 1 தமிழ் Question Paper.pdf" },

  // UNIT TEST 2
  { title: "10th Unit Test 2 English", url: "/pdfs/10TH/UNIT - 2/10th Unit test 2 English question paper.pdf" },
  { title: "10th Unit Test 2 Maths", url: "/pdfs/10TH/UNIT - 2/10th Unit test 2 Maths question paper.pdf" },
  { title: "10th Unit Test 2 Science", url: "/pdfs/10TH/UNIT - 2/10th Unit test 2 Science question paper.pdf" },
  { title: "10th Unit Test 2 Social", url: "/pdfs/10TH/UNIT - 2/10th Unit test 2 Social question paper.pdf" },
  { title: "10th Unit Test 2 Tamil", url: "/pdfs/10TH/UNIT - 2/10th Unit test 2 தமிழ் question paper.pdf" },

  // UNIT TEST 3
  { title: "10th Unit Test 3 English", url: "/pdfs/10TH/UNIT - 3/10th Unit test 3 English Question paper.pdf" },
  { title: "10th Unit Test 3 Maths", url: "/pdfs/10TH/UNIT - 3/10th Unit test 3 Maths Question paper.pdf" },
  { title: "10th Unit Test 3 Science", url: "/pdfs/10TH/UNIT - 3/10th Unit test 3 Science Question paper.pdf" },
  { title: "10th Unit Test 3 Social", url: "/pdfs/10TH/UNIT - 3/10th Unit test 3 Social Question paper.pdf" },
  { title: "10th Unit Test 3 Tamil", url: "/pdfs/10TH/UNIT - 3/10th Unit test 3 தமிழ் Question paper.pdf" }
],
"11th-Std-Science-Question-Papers": [
  // UNIT TEST 1
  { title: "11th Unit Test 1 Biology", url: "/pdfs/11TH SCI/UNIT - 1/11th Unit Test 1 Biology Question Paper.pdf" },
  { title: "11th Unit Test 1 Chemistry", url: "/pdfs/11TH SCI/UNIT - 1/11th Unit Test 1 Chemistry Question Paper.pdf" },
  { title: "11th Unit Test 1 Computer Science", url: "/pdfs/11TH SCI/UNIT - 1/11th Unit Test 1 Computer Science Question Paper.pdf" },
  { title: "11th Unit Test 1 English", url: "/pdfs/11TH SCI/UNIT - 1/11th Unit Test 1 English Question Paper.pdf" },
  { title: "11th Unit Test 1 Maths", url: "/pdfs/11TH SCI/UNIT - 1/11th Unit Test 1 Maths Question Paper.pdf" },
  { title: "11th Unit Test 1 Physics", url: "/pdfs/11TH SCI/UNIT - 1/11th Unit Test 1 Physics Question Paper.pdf" },
  { title: "11th Unit Test 1 Tamil", url: "/pdfs/11TH SCI/UNIT - 1/11th Unit Test 1 தமிழ் Question Paper.pdf" },

  // UNIT TEST 2
  { title: "11th Unit Test 2 Biology", url: "/pdfs/11TH SCI/UNIT - 2/11th Unit Test 2 Biology Question Paper.pdf" },
  { title: "11th Unit Test 2 Chemistry", url: "/pdfs/11TH SCI/UNIT - 2/11th Unit Test 2 Chemistry Question Paper.pdf" },
  { title: "11th Unit Test 2 Computer Science", url: "/pdfs/11TH SCI/UNIT - 2/11th Unit Test 2 Computer Science Question Paper.pdf" },
  { title: "11th Unit Test 2 English", url: "/pdfs/11TH SCI/UNIT - 2/11th Unit Test 2 English Question Paper.pdf" },
  { title: "11th Unit Test 2 Maths", url: "/pdfs/11TH SCI/UNIT - 2/11th Unit Test 2 Maths Question Paper.pdf" },
  { title: "11th Unit Test 2 Physics", url: "/pdfs/11TH SCI/UNIT - 2/11th Unit Test 2 Physics Question Paper.pdf" },
  { title: "11th Unit Test 2 Tamil", url: "/pdfs/11TH SCI/UNIT - 2/11th Unit Test 2 தமிழ் Question Paper.pdf" },

  // UNIT TEST 3
  { title: "11th Unit Test 3 Biology", url: "/pdfs/11TH SCI/UNIT - 3/11th Unit Test 3 Biology Question Paper.pdf" },
  { title: "11th Unit Test 3 Chemistry", url: "/pdfs/11TH SCI/UNIT - 3/11th Unit Test 3 Chemistry Question Paper.pdf" },
  { title: "11th Unit Test 3 Computer Science", url: "/pdfs/11TH SCI/UNIT - 3/11th Unit Test 3 Computer Science Question Paper.pdf" },
  { title: "11th Unit Test 3 English", url: "/pdfs/11TH SCI/UNIT - 3/11th Unit Test 3 English Question Paper.pdf" },
  { title: "11th Unit Test 3 Maths", url: "/pdfs/11TH SCI/UNIT - 3/11th Unit Test 3 Maths Question Paper.pdf" },
  { title: "11th Unit Test 3 Physics", url: "/pdfs/11TH SCI/UNIT - 3/11th Unit Test 3 Physics Question Paper.pdf" },
  { title: "11th Unit Test 3 Tamil", url: "/pdfs/11TH SCI/UNIT - 3/11th Unit Test 3 தமிழ் Question Paper.pdf" },

  // QUARTERLY
  { title: "11th Quarterly Biology", url: "/pdfs/11TH SCI/QUATERLY/11th Biology Quarterly Question Paper 24-25.pdf" },
  { title: "11th Quarterly Chemistry", url: "/pdfs/11TH SCI/QUATERLY/11th Chemistry Quarterly Question paper 24-25.pdf" },
  { title: "11th Quarterly Computer Science", url: "/pdfs/11TH SCI/QUATERLY/11th Computer Science Quarterly Question Paper 24-25.pdf" },
  { title: "11th Quarterly English", url: "/pdfs/11TH SCI/QUATERLY/11th English Quarterly Question paper 24-25.pdf" },
  { title: "11th Quarterly Maths", url: "/pdfs/11TH SCI/QUATERLY/11th Maths Quarterly Question paper 24-25.pdf" },
  { title: "11th Quarterly Physics", url: "/pdfs/11TH SCI/QUATERLY/11th Physics Quarterly Question paper 24-25.pdf" },
  { title: "11th Quarterly Tamil", url: "/pdfs/11TH SCI/QUATERLY/11th தமிழ் Quarterly Question paper 24-25.pdf" },

  // REVISION
  { title: "11th Revision Biology", url: "/pdfs/11TH SCI/REVISION/11th Revision Biology Question paper 24-25.pdf" },
  { title: "11th Revision Chemistry", url: "/pdfs/11TH SCI/REVISION/11th Revision Chemistry Question paper 24-25.pdf" },
  { title: "11th Revision Computer Science", url: "/pdfs/11TH SCI/REVISION/11th Revision Computer Science Question paper 24-25.pdf" },
  { title: "11th Revision English", url: "/pdfs/11TH SCI/REVISION/11th Revision English Question paper 24-25.pdf" },
  { title: "11th Revision Maths", url: "/pdfs/11TH SCI/REVISION/11th Revision Maths Question paper 24-25.pdf" },
  { title: "11th Revision Physics", url: "/pdfs/11TH SCI/REVISION/11th Revision Physics Question paper 24-25.pdf" },
  { title: "11th Revision Tamil", url: "/pdfs/11TH SCI/REVISION/11th Revision தமிழ் Question paper 24-25.pdf" },

  // HALF YEARLY
  { title: "11th Half Yearly Biology", url: "/pdfs/11TH SCI/HALF YEARLY/11th Biology Half Yearly Question paper 24-25.pdf" },
  { title: "11th Half Yearly Chemistry", url: "/pdfs/11TH SCI/HALF YEARLY/11th Chemistry Half Yearly Question paper 24-25.pdf" },
  { title: "11th Half Yearly Computer Science", url: "/pdfs/11TH SCI/HALF YEARLY/11th Computer Science Half Yearly Question paper 24-25.pdf" },
  { title: "11th Half Yearly English", url: "/pdfs/11TH SCI/HALF YEARLY/11th English Half Yearly Question paper 24-25.pdf" },
  { title: "11th Half Yearly Maths", url: "/pdfs/11TH SCI/HALF YEARLY/11th Maths Half Yearly Question paper 24-25.pdf" },
  { title: "11th Half Yearly Physics", url: "/pdfs/11TH SCI/HALF YEARLY/11th Physics Half Yearly Question paper 24-25.pdf" },
  { title: "11th Half Yearly Tamil", url: "/pdfs/11TH SCI/HALF YEARLY/11th தமிழ் Half Yearly Question paper 24-25.pdf" },

  // PUBLIC EXAM
  { title: "11th Public Exam Biology", url: "/pdfs/11TH SCI/PUBLIC EXAM/11th Biology Public Question paper 24-25.pdf" },
  { title: "11th Public Exam Chemistry", url: "/pdfs/11TH SCI/PUBLIC EXAM/11th Chemistry Public Question paper 24-25.pdf" },
  { title: "11th Public Exam Computer Science", url: "/pdfs/11TH SCI/PUBLIC EXAM/11th Computer Science Public Question paper 24-25.pdf" },
  { title: "11th Public Exam English", url: "/pdfs/11TH SCI/PUBLIC EXAM/11th English Public Question paper 24-25.pdf" },
  { title: "11th Public Exam French", url: "/pdfs/11TH SCI/PUBLIC EXAM/11th French Public Question paper 24-25.pdf" },
  { title: "11th Public Exam Maths", url: "/pdfs/11TH SCI/PUBLIC EXAM/11th Maths Public Question paper 24-25.pdf" },
  { title: "11th Public Exam Physics", url: "/pdfs/11TH SCI/PUBLIC EXAM/11th Physics Public Question paper 24-25.pdf" },
  { title: "11th Public Exam Tamil", url: "/pdfs/11TH SCI/PUBLIC EXAM/11th தமிழ் Public Question paper 24-25.pdf" }
],
"11th-Std-Commerce-Question-Papers": [
  // 1ST REVISION
  { title: "11th First Revision Accountancy", url: "/pdfs/11TH COM/1ST REV/11th Revision Accountancy Question paper 24-25.pdf" },
  { title: "11th First Revision Business Maths", url: "/pdfs/11TH COM/1ST REV/11th Revision Business Maths Question paper 24-25.pdf" },
  { title: "11th First Revision Commerce", url: "/pdfs/11TH COM/1ST REV/11th Revision Commerce Question paper 24-25.pdf" },
  { title: "11th First Revision Computer Application", url: "/pdfs/11TH COM/1ST REV/11th Revision Computer Application Question paper 24-25.pdf" },
  { title: "11th First Revision Economics", url: "/pdfs/11TH COM/1ST REV/11th Revision Economics Question paper 24-25.pdf" },
  { title: "11th First Revision English", url: "/pdfs/11TH COM/1ST REV/11th Revision English Question paper 24-25.pdf" },
  { title: "11th First Revision Tamil", url: "/pdfs/11TH COM/1ST REV/11th Revision தமிழ் Question paper 24-25.pdf" },

  // HALF YEARLY
  { title: "11th Half Yearly Accountancy", url: "/pdfs/11TH COM/HALF YEARLY/11th Accountancy Half Yearly Question paper 24-25.pdf" },
  { title: "11th Half Yearly Business Maths", url: "/pdfs/11TH COM/HALF YEARLY/11th Business Maths Half Yearly Question paper 24-25.pdf" },
  { title: "11th Half Yearly Commerce", url: "/pdfs/11TH COM/HALF YEARLY/11th Commerce Half Yearly Question paper 24-25.pdf" },
  { title: "11th Half Yearly Computer Application", url: "/pdfs/11TH COM/HALF YEARLY/11th Computer Application Half Yearly Question paper 24-25.pdf" },
  { title: "11th Half Yearly Economics", url: "/pdfs/11TH COM/HALF YEARLY/11th Economics Half Yearly Question paper 24-25.pdf" },
  { title: "11th Half Yearly English", url: "/pdfs/11TH COM/HALF YEARLY/11th English Half Yearly Question paper 24-25.pdf" },
  { title: "11th Half Yearly Tamil", url: "/pdfs/11TH COM/HALF YEARLY/11th தமிழ் Half Yearly Question paper 24-25.pdf" },

  // PUBLIC EXAM
  { title: "11th Public Exam Accountancy", url: "/pdfs/11TH COM/PUBLIC EXAM/11th Accountancy Public Question paper 24-25.pdf" },
  { title: "11th Public Exam Business Maths", url: "/pdfs/11TH COM/PUBLIC EXAM/11th Business Maths Public Question paper 24-25.pdf" },
  { title: "11th Public Exam Commerce", url: "/pdfs/11TH COM/PUBLIC EXAM/11th Commerce Public Question paper 24-25.pdf" },
  { title: "11th Public Exam Computer Application", url: "/pdfs/11TH COM/PUBLIC EXAM/11th Computer Application Public Question paper 24-25.pdf" },
  { title: "11th Public Exam Economics", url: "/pdfs/11TH COM/PUBLIC EXAM/11th Economics Public Question paper 24-25.pdf" },
  { title: "11th Public Exam English", url: "/pdfs/11TH COM/PUBLIC EXAM/11th English Public Question paper 24-25.pdf" },
  { title: "11th Public Exam French", url: "/pdfs/11TH COM/PUBLIC EXAM/11th French Public Question paper 24-25.pdf" },
  { title: "11th Public Exam Tamil", url: "/pdfs/11TH COM/PUBLIC EXAM/11th தமிழ் Public Question paper 24-25.pdf" },

  // QUARTERLY
  { title: "11th Quarterly Accountancy", url: "/pdfs/11TH COM/QUATERLY/11th Accountancy Quarterly Question paper 24-25.pdf" },
  { title: "11th Quarterly Business Maths", url: "/pdfs/11TH COM/QUATERLY/11th Business Maths Quarterly Question paper 24-25.pdf" },
  { title: "11th Quarterly Commerce", url: "/pdfs/11TH COM/QUATERLY/11th Commerce Quarterly Question paper 24-25.pdf" },
  { title: "11th Quarterly Computer Application", url: "/pdfs/11TH COM/QUATERLY/11th Computer Application Quarterly Question paper 24-25.pdf" },
  { title: "11th Quarterly Economics", url: "/pdfs/11TH COM/QUATERLY/11th Economics Quarterly Question paper 24-25.pdf" },
  { title: "11th Quarterly English", url: "/pdfs/11TH COM/QUATERLY/11th English Quarterly Question paper 24-25.pdf" },
  { title: "11th Quarterly Tamil", url: "/pdfs/11TH COM/QUATERLY/11th தமிழ் Quarterly Question paper 24-25.pdf" },

  // UNIT TEST 1
  { title: "11th Unit Test 1 Accountancy", url: "/pdfs/11TH COM/UNIT - 1/11th Unit Test 1 Accountancy Question Paper.pdf" },
  { title: "11th Unit Test 1 Business Maths", url: "/pdfs/11TH COM/UNIT - 1/11th Unit Test 1 Business Maths Question Paper.pdf" },
  { title: "11th Unit Test 1 Commerce", url: "/pdfs/11TH COM/UNIT - 1/11th Unit Test 1 Commerce Question Paper.pdf" },
  { title: "11th Unit Test 1 Computer Application", url: "/pdfs/11TH COM/UNIT - 1/11th Unit Test 1 Computer Application Question Paper.pdf" },
  { title: "11th Unit Test 1 Economics", url: "/pdfs/11TH COM/UNIT - 1/11th Unit Test 1 Economics Question Paper.pdf" },
  { title: "11th Unit Test 1 English", url: "/pdfs/11TH COM/UNIT - 1/11th Unit Test 1 English Question Paper.pdf" },
  { title: "11th Unit Test 1 Tamil", url: "/pdfs/11TH COM/UNIT - 1/11th Unit Test 1 தமிழ் Question Paper.pdf" },

  // UNIT TEST 2
  { title: "11th Unit Test 2 Accountancy", url: "/pdfs/11TH COM/UNIT - 2/11th Unit Test 2 Accountancy Question Paper.pdf" },
  { title: "11th Unit Test 2 Business Maths", url: "/pdfs/11TH COM/UNIT - 2/11th Unit Test 2 Business Maths Question Paper.pdf" },
  { title: "11th Unit Test 2 Commerce", url: "/pdfs/11TH COM/UNIT - 2/11th Unit Test 2 Commerce Question Paper.pdf" },
  { title: "11th Unit Test 2 Computer Application", url: "/pdfs/11TH COM/UNIT - 2/11th Unit Test 2 Computer Application Question Paper.pdf" },
  { title: "11th Unit Test 2 Economics", url: "/pdfs/11TH COM/UNIT - 2/11th Unit Test 2 Economics Question Paper.pdf" },
  { title: "11th Unit Test 2 English", url: "/pdfs/11TH COM/UNIT - 2/11th Unit Test 2 English Question Paper.pdf" },
  { title: "11th Unit Test 2 Tamil", url: "/pdfs/11TH COM/UNIT - 2/11th Unit Test 2 தமிழ் Question Paper.pdf" },

  // UNIT TEST 3
  { title: "11th Unit Test 3 Accountancy", url: "/pdfs/11TH COM/UNIT - 3/11th Unit Test 3 Accountancy Question Paper.pdf" },
  { title: "11th Unit Test 3 Business Maths", url: "/pdfs/11TH COM/UNIT - 3/11th Unit Test 3 Business Maths Question Paper.pdf" },
  { title: "11th Unit Test 3 Commerce", url: "/pdfs/11TH COM/UNIT - 3/11th Unit Test 3 Commerce Question Paper.pdf" },
  { title: "11th Unit Test 3 Computer Application", url: "/pdfs/11TH COM/UNIT - 3/11th Unit Test 3 Computer Application Question Paper.pdf" },
  { title: "11th Unit Test 3 Economics", url: "/pdfs/11TH COM/UNIT - 3/11th Unit Test 3 Economics Question Paper.pdf" },
  { title: "11th Unit Test 3 English", url: "/pdfs/11TH COM/UNIT - 3/11th Unit Test 3 English Question Paper.pdf" },
  { title: "11th Unit Test 3 Tamil", url: "/pdfs/11TH COM/UNIT - 3/11th Unit Test 3 தமிழ் Question Paper.pdf" }
],
"12th-Std-Commerce-Question-Papers": [
  // 1ST REVISION
  { "title": "12th 1st Revision Accountancy", "url": "/pdfs/12TH COM/1ST REV/12th 1st Revision Accountancy Question paper 24-25.pdf" },
  { "title": "12th 1st Revision Business Maths", "url": "/pdfs/12TH COM/1ST REV/12th 1st Revision Business Maths Question paper 24-25.pdf" },
  { "title": "12th 1st Revision Commerce", "url": "/pdfs/12TH COM/1ST REV/12th 1st Revision Commerce Question paper 24-25.pdf" },
  { "title": "12th 1st Revision Computer Application", "url": "/pdfs/12TH COM/1ST REV/12th 1st Revision Computer Application Question paper 24-25.pdf" },
  { "title": "12th 1st Revision Economics", "url": "/pdfs/12TH COM/1ST REV/12th 1st Revision Economics Question Paper 24-25.pdf" },
  { "title": "12th 1st Revision English", "url": "/pdfs/12TH COM/1ST REV/12th 1st Revision English Question Paper 24-25.pdf" },
  { "title": "12th 1st Revision Tamil", "url": "/pdfs/12TH COM/1ST REV/12th 1st Revision தமிழ் Question Paper 24-25.pdf" },

  // 2ND REVISION
  { "title": "12th 2nd Revision Accountancy", "url": "/pdfs/12TH COM/2ND REV/12th 2nd Revision Accountancy Question paper 24-25.pdf" },
  { "title": "12th 2nd Revision Business Maths", "url": "/pdfs/12TH COM/2ND REV/12th 2nd Revision Business Maths Question paper 24-25.pdf" },
  { "title": "12th 2nd Revision Commerce", "url": "/pdfs/12TH COM/2ND REV/12th 2nd Revision Commerce Question paper 24-25.pdf" },
  { "title": "12th 2nd Revision Computer Application", "url": "/pdfs/12TH COM/2ND REV/12th 2nd Revision Computer Application Question paper 24-25.pdf" },
  { "title": "12th 2nd Revision Economics", "url": "/pdfs/12TH COM/2ND REV/12th 2nd Revision Economics Question paper 24-25.pdf" },
  { "title": "12th 2nd Revision English", "url": "/pdfs/12TH COM/2ND REV/12th 2nd Revision English Question paper 24-25.pdf" },
  { "title": "12th 2nd Revision Tamil", "url": "/pdfs/12TH COM/2ND REV/12th 2nd Revision தமிழ் Question paper 24-25.pdf" },

  // HALF YEARLY
  { "title": "12th Accountancy Half Yearly", "url": "/pdfs/12TH COM/HALF YEARLY/12th Accountancy Half Yearly Question paper 24-25.pdf" },
  { "title": "12th Business Maths Half Yearly", "url": "/pdfs/12TH COM/HALF YEARLY/12th Business Maths Half Yearly Question paper 24-25.pdf" },
  { "title": "12th Commerce Half Yearly", "url": "/pdfs/12TH COM/HALF YEARLY/12th Commerce Half Yearly Question paper 24-25.pdf" },
  { "title": "12th Economics Half Yearly", "url": "/pdfs/12TH COM/HALF YEARLY/12th Economics Half Yearly Question paper 24-25.pdf" },
  { "title": "12th English Half Yearly", "url": "/pdfs/12TH COM/HALF YEARLY/12th English Half Yearly Question paper 24-25.pdf" },
  { "title": "12th Tamil Half Yearly", "url": "/pdfs/12TH COM/HALF YEARLY/12th தமிழ் Half Yearly Question paper 24-25.pdf" },

  // PUBLIC EXAM
  { "title": "12th Accountancy Public Exam", "url": "/pdfs/12TH COM/PUBLIC EXAM/12th Accountancy Public Question paper 24-25.pdf" },
  { "title": "12th Business Maths Public Exam", "url": "/pdfs/12TH COM/PUBLIC EXAM/12th Business Maths Public Question paper 24-25.pdf" },
  { "title": "12th Commerce Public Exam", "url": "/pdfs/12TH COM/PUBLIC EXAM/12th Commerce Public Question paper 24-25.pdf" },
  { "title": "12th Computer Application Public Exam", "url": "/pdfs/12TH COM/PUBLIC EXAM/12th Computer Application Public Question paper 24-25.pdf" },
  { "title": "12th Economics Public Exam", "url": "/pdfs/12TH COM/PUBLIC EXAM/12th Economics Public Question paper 24-25.pdf" },
  { "title": "12th English Public Exam", "url": "/pdfs/12TH COM/PUBLIC EXAM/12th English Public Question paper 24-25.pdf" },
  { "title": "12th Tamil Public Exam", "url": "/pdfs/12TH COM/PUBLIC EXAM/12th தமிழ் Public Question paper 24-25.pdf" },

  // QUARTERLY
  { "title": "12th English Quarterly", "url": "/pdfs/12TH COM/QUATERLY/12th English Quarterly Question Paper 24-25.pdf" },
  { "title": "12th Accountancy Quarterly", "url": "/pdfs/12TH COM/QUATERLY/12th Accountancy Quarterly Question paper 24-25.pdf" },
  { "title": "12th Business Maths Quarterly", "url": "/pdfs/12TH COM/QUATERLY/12th Business Maths Quarterly Question paper 24-25.pdf" },
  { "title": "12th Commerce Quarterly", "url": "/pdfs/12TH COM/QUATERLY/12th Commerce Quarterly Question paper 24-25.pdf" },
  { "title": "12th Computer Application Quarterly", "url": "/pdfs/12TH COM/QUATERLY/12th Computer application Quarterly Question paper 24-25.pdf" },
  { "title": "12th Economics Quarterly", "url": "/pdfs/12TH COM/QUATERLY/12th Economics Quarterly Question paper 24-25.pdf" },
  { "title": "12th Tamil Quarterly", "url": "/pdfs/12TH COM/QUATERLY/12th தமிழ் Quarterly Question paper 24-25.pdf" },

  // UNIT TEST - 1
  { "title": "12th Unit Test 1 Accountancy", "url": "/pdfs/12TH COM/UNIT - 1/12th Accountancy Unit Test-1 Question Paper 24-25.pdf" },
  { "title": "12th Unit Test 1 English", "url": "/pdfs/12TH COM/UNIT - 1/12th English Unit-1 Question paper 24-25.pdf" },
  { "title": "12th Unit Test 1 Business Maths", "url": "/pdfs/12TH COM/UNIT - 1/12th Unit Test-1 Business Maths Question Paper 24-25.pdf" },
  { "title": "12th Unit Test 1 Computer Application", "url": "/pdfs/12TH COM/UNIT - 1/12th Unit Test-1 CA Question Paper 24-25.pdf" },
  { "title": "12th Unit Test 1 Commerce", "url": "/pdfs/12TH COM/UNIT - 1/12th Unit Test-1 Commerce Question Paper 24-25.pdf" },
  { "title": "12th Unit Test 1 Economics", "url": "/pdfs/12TH COM/UNIT - 1/12th Unit Test-1 Economics Question Paper 24-25.pdf" },
  { "title": "12th Unit Test 1 Tamil", "url": "/pdfs/12TH COM/UNIT - 1/12th தமிழ் Unit-1 Question paper 24-25.pdf" },

  // UNIT TEST - 2
  { "title": "12th Unit Test 2 Accountancy", "url": "/pdfs/12TH COM/UNIT - 2/12th Unit Test - 2 Accountancy Question Paper 24-25.pdf" },
  { "title": "12th Unit Test 2 Business Maths", "url": "/pdfs/12TH COM/UNIT - 2/12th Unit Test - 2 Business Maths Question Paper 24-25.pdf" },
  { "title": "12th Unit Test 2 Commerce", "url": "/pdfs/12TH COM/UNIT - 2/12th Unit Test - 2 Commerce Question Paper 24-25.pdf" },
  { "title": "12th Unit Test 2 Economics", "url": "/pdfs/12TH COM/UNIT - 2/12th Unit Test - 2 Economic Question Paper 24-25.pdf" },
  { "title": "12th Unit Test 2 English", "url": "/pdfs/12TH COM/UNIT - 2/12th Unit Test - 2 English Question Paper 24-25.pdf" },
  { "title": "12th Unit Test 2 Computer Application", "url": "/pdfs/12TH COM/UNIT - 2/12th Unit Test-2 CA Question Paper 24-25.pdf" },
  { "title": "12th Unit Test 2 Tamil", "url": "/pdfs/12TH COM/UNIT - 2/12th Unit Test - 2 தமிழ் Question Paper 24-25.pdf" },

  // UNIT TEST - 3
  { "title": "12th Unit Test 3 Accountancy", "url": "/pdfs/12TH COM/UNIT - 3/12th Unit Test - 3 Accountancy Question Paper 24-25.pdf" },
  { "title": "12th Unit Test 3 Commerce", "url": "/pdfs/12TH COM/UNIT - 3/12th Unit Test - 3 Commerce Question Paper 24-25.pdf" },
  { "title": "12th Unit Test 3 English", "url": "/pdfs/12TH COM/UNIT - 3/12th Unit Test - 3 English Question Paper 24-25.pdf" },
  { "title": "12th Unit Test 3 Tamil", "url": "/pdfs/12TH COM/UNIT - 3/12th Unit Test - 3 தமிழ் Question Paper 24-25.pdf" },
  { "title": "12th Unit Test 3 Business Maths", "url": "/pdfs/12TH COM/UNIT - 3/12th Unit Test 3 Business Maths Question Paper.pdf" },
  { "title": "12th Unit Test 3 Economics", "url": "/pdfs/12TH COM/UNIT - 3/12th Unit Test 3 Economics Question Paper.pdf" }
],
"12th-Std-Science-Question-Papers": [
  // 1ST REVISION
  { "title": "12th 1st Revision Biology", "url": "/pdfs/12TH SCI/1ST REV/12th 1st Revision Biology Question paper 24-25.pdf" },
  { "title": "12th 1st Revision Chemistry", "url": "/pdfs/12TH SCI/1ST REV/12th 1st Revision Chemistry Question paper 24-25.pdf" },
  { "title": "12th 1st Revision Computer Science", "url": "/pdfs/12TH SCI/1ST REV/12th 1st Revision Computer Science Question paper 24-25.pdf" },
  { "title": "12th 1st Revision English", "url": "/pdfs/12TH SCI/1ST REV/12th 1st Revision English Question Paper 24-25.pdf" },
  { "title": "12th 1st Revision Mathematics", "url": "/pdfs/12TH SCI/1ST REV/12th 1st Revision Mathematics Question paper 24-25.pdf" },
  { "title": "12th 1st Revision Physics", "url": "/pdfs/12TH SCI/1ST REV/12th 1st Revision Physics Question Paper 24-25.pdf" },
  { "title": "12th 1st Revision Tamil", "url": "/pdfs/12TH SCI/1ST REV/12th 1st Revision தமிழ் Question Paper 24-25.pdf" },

  // 2ND REVISION
  { "title": "12th 2nd Revision Biology", "url": "/pdfs/12TH SCI/2ND REV/12th 2nd Revision Biology Question paper 24-25.pdf" },
  { "title": "12th 2nd Revision Computer Science", "url": "/pdfs/12TH SCI/2ND REV/12th 2nd Revision Computer Science Question paper 24-25.pdf" },
  { "title": "12th 2nd Revision English", "url": "/pdfs/12TH SCI/2ND REV/12th 2nd Revision English Question paper 24-25.pdf" },
  { "title": "12th 2nd Revision Physics", "url": "/pdfs/12TH SCI/2ND REV/12th 2nd Revision Physics Question paper 24-25.pdf" },
  { "title": "12th 2nd Revision Tamil", "url": "/pdfs/12TH SCI/2ND REV/12th 2nd Revision தமிழ் Question paper 24-25.pdf" },

  // HALF YEARLY
  { "title": "12th Biology Half Yearly", "url": "/pdfs/12TH SCI/HALF YEARLY/12th Biology Half Yearly Question paper 24-25.pdf" },
  { "title": "12th Chemistry Half Yearly", "url": "/pdfs/12TH SCI/HALF YEARLY/12th Chemistry Half Yearly Question paper 24-25.pdf" },
  { "title": "12th Computer Science Half Yearly", "url": "/pdfs/12TH SCI/HALF YEARLY/12th Computer Science Half Yearly Question paper 24-25.pdf" },
  { "title": "12th English Half Yearly", "url": "/pdfs/12TH SCI/HALF YEARLY/12th English Half Yearly Question paper 24-25.pdf" },
  { "title": "12th Mathematics Half Yearly", "url": "/pdfs/12TH SCI/HALF YEARLY/12th Mathematic Half Yearly Question paper 24-25.pdf" },
  { "title": "12th Physics Half Yearly", "url": "/pdfs/12TH SCI/HALF YEARLY/12th Physics Half Yearly Question paper 24-25.pdf" },
  { "title": "12th Tamil Half Yearly", "url": "/pdfs/12TH SCI/HALF YEARLY/12th தமிழ் Half Yearly Question paper 24-25.pdf" },

  // PUBLIC EXAM
  { "title": "12th Botany Public Exam", "url": "/pdfs/12TH SCI/PUBLIC EXAM/12th Botany Public Question paper 24-25.pdf" },
  { "title": "12th English Public Exam", "url": "/pdfs/12TH SCI/PUBLIC EXAM/12th English Public Question paper 24-25.pdf" },
  { "title": "12th Physics Public Exam", "url": "/pdfs/12TH SCI/PUBLIC EXAM/12th Physics Public Question paper 24-25.pdf" },
  { "title": "12th Tamil Public Exam", "url": "/pdfs/12TH SCI/PUBLIC EXAM/12th தமிழ் Public Question paper 24-25.pdf" },

  // QUARTERLY
  { "title": "12th English Quarterly", "url": "/pdfs/12TH SCI/QUATERLY/12th English Quarterly Question Paper 24-25.pdf" },
  { "title": "12th Biology Quarterly", "url": "/pdfs/12TH SCI/QUATERLY/12th Biology Quarterly Question paper 24-25.pdf" },
  { "title": "12th Chemistry Quarterly", "url": "/pdfs/12TH SCI/QUATERLY/12th Chemistry Quarterly Question paper 24-25.pdf" },
  { "title": "12th Mathematics Quarterly", "url": "/pdfs/12TH SCI/QUATERLY/12th Mathematics Quarterly Question paper 24-25.pdf" },
  { "title": "12th Physics Quarterly", "url": "/pdfs/12TH SCI/QUATERLY/12th Physics Quarterly Question paper 24-25.pdf" },
  { "title": "12th Tamil Quarterly", "url": "/pdfs/12TH SCI/QUATERLY/12th தமிழ் Quarterly Question paper 24-25.pdf" },

  // UNIT TEST - 1
  { "title": "12th Unit Test 1 Biology", "url": "/pdfs/12TH SCI/UNIT - 1/12th Biology Unit-1 Question paper 24-25.pdf" },
  { "title": "12th Unit Test 1 Chemistry", "url": "/pdfs/12TH SCI/UNIT - 1/12th Chemistry Unit-1 Question paper 24-25.pdf" },
  { "title": "12th Unit Test 1 Computer Science", "url": "/pdfs/12TH SCI/UNIT - 1/12th Computer Science Unit-1 Question paper 24-25.pdf" },
  { "title": "12th Unit Test 1 English", "url": "/pdfs/12TH SCI/UNIT - 1/12th English Unit-1 Question paper 24-25.pdf" },
  { "title": "12th Unit Test 1 Mathematics", "url": "/pdfs/12TH SCI/UNIT - 1/12th Mathematics Unit-1 Question paper 24-25.pdf" },
  { "title": "12th Unit Test 1 Physics", "url": "/pdfs/12TH SCI/UNIT - 1/12th Physics Unit-1 Question paper 24-25.pdf" },
  { "title": "12th Unit Test 1 Tamil", "url": "/pdfs/12TH SCI/UNIT - 1/12th தமிழ் Unit-1 Question paper 24-25.pdf" },

  // UNIT TEST - 2
  { "title": "12th Unit Test 2 Biology", "url": "/pdfs/12TH SCI/UNIT - 2/12th Unit Test - 2 Biology Question paper 24-25.pdf" },
  { "title": "12th Unit Test 2 Computer Science", "url": "/pdfs/12TH SCI/UNIT - 2/12th Unit Test - 2 Computer Science Question paper 24-25.pdf" },
  { "title": "12th Unit Test 2 English", "url": "/pdfs/12TH SCI/UNIT - 2/12th Unit Test - 2 English Question paper 24-25.pdf" },
  { "title": "12th Unit Test 2 Mathematics", "url": "/pdfs/12TH SCI/UNIT - 2/12th Unit Test - 2 Mathematics Question paper 24-25.pdf" },
  { "title": "12th Unit Test 2 Physics", "url": "/pdfs/12TH SCI/UNIT - 2/12th Unit Test - 2 Physics Question paper 24-25.pdf" },
  { "title": "12th Unit Test 2 Tamil", "url": "/pdfs/12TH SCI/UNIT - 2/12th Unit Test - 2 தமிழ் Question Paper 24-25.pdf" },
  { "title": "12th Unit Test 2 Chemistry", "url": "/pdfs/12TH SCI/UNIT - 2/12th Unit Test - 2 Chemistry Question paper 24-25.pdf" },

  // UNIT TEST - 3
  { "title": "12th Unit Test 3 Biology", "url": "/pdfs/12TH SCI/UNIT - 3/12th Unit Test - 3 Biology Question Paper 24-25.pdf" },
  { "title": "12th Unit Test 3 Chemistry", "url": "/pdfs/12TH SCI/UNIT - 3/12th Unit Test - 3 Chemistry Question Paper 24-25.pdf" },
  { "title": "12th Unit Test 3 Computer Science", "url": "/pdfs/12TH SCI/UNIT - 3/12th Unit Test - 3 Computer Science Question Paper 24-25.pdf" },
  { "title": "12th Unit Test 3 English", "url": "/pdfs/12TH SCI/UNIT - 3/12th Unit Test - 3 English Question Paper 24-25.pdf" },
  { "title": "12th Unit Test 3 Mathematics", "url": "/pdfs/12TH SCI/UNIT - 3/12th Unit Test - 3 Mathematics Question Paper 24-25.pdf" },
  { "title": "12th Unit Test 3 Physics", "url": "/pdfs/12TH SCI/UNIT - 3/12th Unit Test - 3 Physics Question Paper 24-25.pdf" },
  { "title": "12th Unit Test 3 Tamil", "url": "/pdfs/12TH SCI/UNIT - 3/12th Unit Test - 3 தமிழ் Question Paper 24-25.pdf" }

],
};


// --------------------------------------------------
// 2025-2026 NEW RESOURCES
// --------------------------------------------------

const notesResources2025: ResourceMap = {

"6th-Std-Question-Papers": [

  // 1ST MID TERM
  { "title": "6th First Mid Term English", "url": "/pdfs/2025-2026/6th/1st Mid Term/6th First Mid Term English Question paper 25-26.pdf" },
  { "title": "6th First Mid Term Maths", "url": "/pdfs/2025-2026/6th/1st Mid Term/6th First Mid Term Maths Question paper 25-26.pdf" },
  { "title": "6th First Mid Term Science", "url": "/pdfs/2025-2026/6th/1st Mid Term/6th First Mid Term Science Question paper 25-26.pdf" },
  { "title": "6th First Mid Term Social Science", "url": "/pdfs/2025-2026/6th/1st Mid Term/6th First Mid Term Social Science Question paper 25-26.pdf" },
  { "title": "6th First Mid Term Tamil", "url": "/pdfs/2025-2026/6th/1st Mid Term/6th First Mid Term Tamil Question paper 25-26.pdf" },

  // 1ST TERM
  { "title": "6th First Term English", "url": "/pdfs/2025-2026/6th/1st Term/6th English1st Term question paper.pdf" },
  { "title": "6th First Term Maths", "url": "/pdfs/2025-2026/6th/1st Term/6th Maths 1st Term question paper.pdf" },
  { "title": "6th First Term Science", "url": "/pdfs/2025-2026/6th/1st Term/6th science 1st term.pdf" },
  { "title": "6th First Term Social Science", "url": "/pdfs/2025-2026/6th/1st Term/6th social science 1st term.pdf" },
  { "title": "6th First Term Tamil", "url": "/pdfs/2025-2026/6th/1st Term/6th Tamil 1st Term question paper.pdf" },

  // 2ND MID TERM
  { "title": "6th Second Mid Term English", "url": "/pdfs/2025-2026/6th/2nd Mid term/6th English 2nd Mid Term question paper.pdf" },
  { "title": "6th Second Mid Term Maths", "url": "/pdfs/2025-2026/6th/2nd Mid term/6th Maths 2nd mid term.pdf" },
  { "title": "6th Second Mid Term Science", "url": "/pdfs/2025-2026/6th/2nd Mid term/6th science 2nd mid term.pdf" },
  { "title": "6th Second Mid Term Social Science", "url": "/pdfs/2025-2026/6th/2nd Mid term/6th Social science 2nd Mid Term question paper.pdf" },
  { "title": "6th Second Mid Term Tamil", "url": "/pdfs/2025-2026/6th/2nd Mid term/6th Tamil 2nd Mid term question paper.pdf" },

  // 2ND TERM
  { "title": "6th Second Term English", "url": "/pdfs/2025-2026/6th/2nd Term/6th English 2nd Term question paper.pdf" },
  { "title": "6th Second Term Maths", "url": "/pdfs/2025-2026/6th/2nd Term/6th Maths 2nd term question paper.pdf" },
  { "title": "6th Second Term Science", "url": "/pdfs/2025-2026/6th/2nd Term/6th Science 2nd Term question paper.pdf" },
  { "title": "6th Second Term Social Science", "url": "/pdfs/2025-2026/6th/2nd Term/6th Social science 2nd Term question paper.pdf" },
  { "title": "6th Second Term Tamil", "url": "/pdfs/2025-2026/6th/2nd Term/6th Tamil 2nd Term question paper.pdf" },

  // 3RD MID TERM
  { "title": "6th Third Mid Term English", "url": "/pdfs/2025-2026/6th/3rd Mid term/6th English 3rd mid term question paper.pdf" },
  { "title": "6th Third Mid Term Maths", "url": "/pdfs/2025-2026/6th/3rd Mid term/6th Maths 3rd Mid Term question paper.pdf" },
  { "title": "6th Third Mid Term Science", "url": "/pdfs/2025-2026/6th/3rd Mid term/6th Science 3rd Mid Term question paper.pdf" },
  { "title": "6th Third Mid Term Social Science", "url": "/pdfs/2025-2026/6th/3rd Mid term/6th Social science 3rd Mid Term question paper.pdf" },
  { "title": "6th Third Mid Term Tamil", "url": "/pdfs/2025-2026/6th/3rd Mid term/6th Tamil 3rd Mid term question paper.pdf" },

  // 3RD TERM
  { "title": "6th Third Term English", "url": "/pdfs/2025-2026/6th/3rd Term/6th English 3rd Term question paper.pdf" },
  { "title": "6th Third Term Maths", "url": "/pdfs/2025-2026/6th/3rd Term/6th Maths 3rd Term question paper.pdf" },
  { "title": "6th Third Term Science", "url": "/pdfs/2025-2026/6th/3rd Term/6th Science 3rd Term question paper.pdf" },
  { "title": "6th Third Term Social Science", "url": "/pdfs/2025-2026/6th/3rd Term/6th Social science 3rd Term question paper.pdf" },
  { "title": "6th Third Term Tamil", "url": "/pdfs/2025-2026/6th/3rd Term/6th Tamil 3rd Term question paper.pdf" },
],

"7th-Std-Question-Papers": [

  // 1ST MID TERM
  { "title": "7th First Mid Term English", "url": "/pdfs/2025-2026/7th/1st Mid term/7th First Mid Term English Question paper 25-26.pdf" },
  { "title": "7th First Mid Term Maths", "url": "/pdfs/2025-2026/7th/1st Mid term/7th First Mid Term Maths Question paper 25-26.pdf" },
  { "title": "7th First Mid Term Science", "url": "/pdfs/2025-2026/7th/1st Mid term/7th First Mid Term Science Question paper 25-26.pdf" },
  { "title": "7th First Mid Term Social Science", "url": "/pdfs/2025-2026/7th/1st Mid term/7th First Mid Term Social Science Question paper 25-26.pdf" },
  { "title": "7th First Mid Term Tamil", "url": "/pdfs/2025-2026/7th/1st Mid term/7th First Mid Term தமிழ் Question paper 25-26.pdf" },

  // 1ST TERM
  { "title": "7th First Term English", "url": "/pdfs/2025-2026/7th/1st term/7th English 1st Term question paper.pdf" },
  { "title": "7th First Term Maths", "url": "/pdfs/2025-2026/7th/1st term/7th Maths 1st Term question paper.pdf" },
  { "title": "7th First Term Science", "url": "/pdfs/2025-2026/7th/1st term/7th Science 1st Term question paper.pdf" },
  { "title": "7th First Term Social Science", "url": "/pdfs/2025-2026/7th/1st term/7th Social science 1st Term question paper.pdf" },
  { "title": "7th First Term Tamil", "url": "/pdfs/2025-2026/7th/1st term/7th Tamil 1st Term question paper.pdf" },

  // 2ND MID TERM
  { "title": "7th Second Mid Term English", "url": "/pdfs/2025-2026/7th/2nd Mid term/7th English 2nd mid term question paper.pdf" },
  { "title": "7th Second Mid Term Maths", "url": "/pdfs/2025-2026/7th/2nd Mid term/7th Maths 2nd mid term question paper.pdf" },
  { "title": "7th Second Mid Term Science", "url": "/pdfs/2025-2026/7th/2nd Mid term/7th Science 2nd Mid Term question paper.pdf" },
  { "title": "7th Second Mid Term Social Science", "url": "/pdfs/2025-2026/7th/2nd Mid term/7th Social science 2nd Mid Term question paper.pdf" },
  { "title": "7th Second Mid Term Tamil", "url": "/pdfs/2025-2026/7th/2nd Mid term/7th tamil 2nd mid term question paper.pdf" },

  // 2ND TERM
  { "title": "7th Second Term English", "url": "/pdfs/2025-2026/7th/2nd term/7th English 2nd Term question paper.pdf" },
  { "title": "7th Second Term Maths", "url": "/pdfs/2025-2026/7th/2nd term/7th Maths 2nd Term question paper.pdf" },
  { "title": "7th Second Term Science", "url": "/pdfs/2025-2026/7th/2nd term/7th Science 2nd Term question paper.pdf" },
  { "title": "7th Second Term Social Science", "url": "/pdfs/2025-2026/7th/2nd term/7th Social science 2nd Term question paper.pdf" },
  { "title": "7th Second Term Tamil", "url": "/pdfs/2025-2026/7th/2nd term/7th Tamil 2nd term question paper.pdf" },

  // 3RD MID TERM
  { "title": "7th Third Mid Term English", "url": "/pdfs/2025-2026/7th/3rd Mid term/7th English 3rd Mid Term question paper.pdf" },
  { "title": "7th Third Mid Term Maths", "url": "/pdfs/2025-2026/7th/3rd Mid term/7th Maths 3rd Mid Term question paper.pdf" },
  { "title": "7th Third Mid Term Science", "url": "/pdfs/2025-2026/7th/3rd Mid term/7th Science 3rd Mid Term question paper.pdf" },
  { "title": "7th Third Mid Term Social Science", "url": "/pdfs/2025-2026/7th/3rd Mid term/7th Social science 3rd Mid Term question paper.pdf" },
  { "title": "7th Third Mid Term Tamil", "url": "/pdfs/2025-2026/7th/3rd Mid term/7th Tamil 3rd Mid term question paper.pdf" },

  // 3RD TERM
  { "title": "7th Third Term English", "url": "/pdfs/2025-2026/7th/3rd term/7th English 3rd Term question paper.pdf" },
  { "title": "7th Third Term Maths", "url": "/pdfs/2025-2026/7th/3rd term/7th Maths 3rd Term question paper.pdf" },
  { "title": "7th Third Term Social Science", "url": "/pdfs/2025-2026/7th/3rd term/7th Social science 3rd Term question paper.pdf" },
  { "title": "7th Third Term Tamil", "url": "/pdfs/2025-2026/7th/3rd term/7th Tamil 3rd Term question paper.pdf" },

],

"8th-Std-Question-Papers": [

  // 1ST MID TERM
  { "title": "8th First Mid Term English", "url": "/pdfs/2025-2026/8th/1st Mid term/8th First Mid Term English Question paper 25-26.pdf" },
  { "title": "8th First Mid Term Maths", "url": "/pdfs/2025-2026/8th/1st Mid term/8th First Mid Term Maths Question paper 25-26.pdf" },
  { "title": "8th First Mid Term Science", "url": "/pdfs/2025-2026/8th/1st Mid term/8th First Mid Term Science Question paper 25-26.pdf" },
  { "title": "8th First Mid Term Social Science", "url": "/pdfs/2025-2026/8th/1st Mid term/8th First Mid Term Social Science Question paper 25-26.pdf" },
  { "title": "8th First Mid Term Tamil", "url": "/pdfs/2025-2026/8th/1st Mid term/8th First Mid Term தமிழ் Question paper 25-26.pdf" },

// 2ND MID TERM
{ "title": "8th Second Mid Term English", "url": "/pdfs/2025-2026/8th/2nd Mid term/8th English 2nd Mid Term question paper.pdf" },
{ "title": "8th Second Mid Term Maths", "url": "/pdfs/2025-2026/8th/2nd Mid term/8th Maths 2nd Mid Term question paper.pdf" },
{ "title": "8th Second Mid Term Science", "url": "/pdfs/2025-2026/8th/2nd Mid term/8th Science 2nd Mid Term question paper.pdf" },
{ "title": "8th Second Mid Term Social Science", "url": "/pdfs/2025-2026/8th/2nd Mid term/8th Social science 2nd Mid Term question paper.pdf" },
{ "title": "8th Second Mid Term Tamil", "url": "/pdfs/2025-2026/8th/2nd Mid term/8th Tamil 2nd Mid Term question paper.pdf" },

// 3RD MID TERM
{ "title": "8th Third Mid Term English", "url": "/pdfs/2025-2026/8th/3rd Mid term/8th English 3rd mid term question paper.pdf" },
{ "title": "8th Third Mid Term Maths", "url": "/pdfs/2025-2026/8th/3rd Mid term/8th Maths 3rd Mid Term question paper.pdf" },
{ "title": "8th Third Mid Term Science", "url": "/pdfs/2025-2026/8th/3rd Mid term/8th Science 3rd mid term question paper.pdf" },
{ "title": "8th Third Mid Term Social Science", "url": "/pdfs/2025-2026/8th/3rd Mid term/8th Social science 3rd mid term question paper.pdf" },
{ "title": "8th Third Mid Term Tamil", "url": "/pdfs/2025-2026/8th/3rd Mid term/8th Tamil 3rd mid term question paper.pdf" },

// ANNUAL EXAM
{ "title": "8th Annual Exam English", "url": "/pdfs/2025-2026/8th/Annual Exam/8th English 3rd Term question paper.pdf" },
{ "title": "8th Annual Exam Maths", "url": "/pdfs/2025-2026/8th/Annual Exam/8th Maths 3rd Term question paper.pdf" },
{ "title": "8th Annual Exam Science", "url": "/pdfs/2025-2026/8th/Annual Exam/8th Science Annual exam question paper.pdf" },
{ "title": "8th Annual Exam Social Science", "url": "/pdfs/2025-2026/8th/Annual Exam/8th Social science Annual exam question paper.pdf" },
{ "title": "8th Annual Exam Tamil", "url": "/pdfs/2025-2026/8th/Annual Exam/8th Tamil 3rd Term question paper.pdf" },
// HALF YEARLY
  { title: "8th Half Yearly English", url: "/pdfs/2025-2026/8th/Half Yearly/8th English Half yearly question paper.pdf" },
  { title: "8th Half Yearly Maths", url: "/pdfs/2025-2026/8th/Half Yearly/8th Maths Half yearly question paper.pdf" },
  { title: "8th Half Yearly Science", url: "/pdfs/2025-2026/8th/Half Yearly/8th Science Half yearly question paper.pdf" },
  { title: "8th Half Yearly Social Science", url: "/pdfs/2025-2026/8th/Half Yearly/8th Social science half yearly question paper.pdf" },
  { title: "8th Half Yearly Tamil", url: "/pdfs/2025-2026/8th/Half Yearly/8th Tamil Half yearly question paper.pdf" },

  // QUARTERLY
  { title: "8th Quarterly English", url: "/pdfs/2025-2026/8th/Quarterly/8th English quarterly exam question paper.pdf" },
  { title: "8th Quarterly Maths", url: "/pdfs/2025-2026/8th/Quarterly/8th Maths  quarterly exam question paper.pdf" },
  { title: "8th Quarterly Science", url: "/pdfs/2025-2026/8th/Quarterly/8th science  quarterly exam question paper.pdf" },
  { title: "8th Quarterly Social Science", url: "/pdfs/2025-2026/8th/Quarterly/8th social science quarterly exam question paper.pdf" },
  { title: "8th Quarterly Tamil", url: "/pdfs/2025-2026/8th/Quarterly/8th Tamil Quarterly  exam question paper.pdf" },

  // 2ND MID TERM
  { title: "8th 2nd Mid Term English", url: "/pdfs/2025-2026/8th/2nd Mid Term/8th English 2nd Mid Term question paper.pdf" },
  { title: "8th 2nd Mid Term Maths", url: "/pdfs/2025-2026/8th/2nd Mid Term/8th Maths 2nd Mid Term question paper.pdf" },
  { title: "8th 2nd Mid Term Science", url: "/pdfs/2025-2026/8th/2nd Mid Term/8th Science 2nd Mid Term question paper.pdf" },
  { title: "8th 2nd Mid Term Social Science", url: "/pdfs/2025-2026/8th/2nd Mid Term/8th Social science 2nd Mid Term question paper.pdf" },
  { title: "8th 2nd Mid Term Tamil", url: "/pdfs/2025-2026/8th/2nd Mid Term/8th Tamil 2nd Mid Term question paper.pdf" },

  // 3RD MID TERM
  { title: "8th 3rd Mid Term English", url: "/pdfs/2025-2026/8th/3rd Mid term/8th English 3rd mid term question paper.pdf" },
  { title: "8th 3rd Mid Term Maths", url: "/pdfs/2025-2026/8th/3rd Mid term/8th Maths 3rd mid term question paper.pdf" },
  { title: "8th 3rd Mid Term Science", url: "/pdfs/2025-2026/8th/3rd Mid term/8th Science 3rd mid term question paper.pdf" },
  { title: "8th 3rd Mid Term Social Science", url: "/pdfs/2025-2026/8th/3rd Mid term/8th Social science 3rd mid term question paper.pdf" },
  { title: "8th 3rd Mid Term Tamil", url: "/pdfs/2025-2026/8th/3rd Mid term/8th Tamil 3rd mid term question paper.pdf" },

  // ANNUAL EXAM
  { title: "8th Annual Exam English", url: "/pdfs/2025-2026/8th/Annual Exam/8th English 3rd Term question paper.pdf" },
  { title: "8th Annual Exam Maths", url: "/pdfs/2025-2026/8th/Annual Exam/8th Maths 3rd Term question paper.pdf" },
  { title: "8th Annual Exam Science", url: "/pdfs/2025-2026/8th/Annual Exam/8th Science Annual exam question paper.pdf" },
  { title: "8th Annual Exam Social Science", url: "/pdfs/2025-2026/8th/Annual Exam/8th Social science Annual exam question paper.pdf" },
  { title: "8th Annual Exam Tamil", url: "/pdfs/2025-2026/8th/Annual Exam/8th Tamil 3rd Term question paper.pdf" },
],


// --------------------------------------------------
// 9TH STANDARD - 2025-2026
// --------------------------------------------------

"9th-Std-Question-Papers": [

  // 1ST MID TERM
  { title: "9th First Mid Term English", url: "/pdfs/2025-2026/9th/1st Mid Term/9th First Mid Term English Question paper 25-26.pdf" },
  { title: "9th First Mid Term Maths", url: "/pdfs/2025-2026/9th/1st Mid Term/9th First Mid Term Maths Question paper 25-26.pdf" },
  { title: "9th First Mid Term Science", url: "/pdfs/2025-2026/9th/1st Mid Term/9th First Mid Term Science Question paper 25-26.pdf" },
  { title: "9th First Mid Term Social Science", url: "/pdfs/2025-2026/9th/1st Mid Term/9th First Mid Term Social Science Question paper 25-26.pdf" },
  { title: "9th First Mid Term Tamil", url: "/pdfs/2025-2026/9th/1st Mid Term/9th First Mid Term தமிழ் Question paper 25-26.pdf" },

  // 2ND MID TERM
  { title: "9th 2nd Mid Term English", url: "/pdfs/2025-2026/9th/2nd Mid Term/9th English 2nd Mid Term question paper.pdf" },
  { title: "9th 2nd Mid Term Maths", url: "/pdfs/2025-2026/9th/2nd Mid Term/9th Maths 2nd Mid Term question paper.pdf" },
  { title: "9th 2nd Mid Term Science", url: "/pdfs/2025-2026/9th/2nd Mid Term/9th Science 2nd Mid Term question paper.pdf" },
  { title: "9th 2nd Mid Term Social Science", url: "/pdfs/2025-2026/9th/2nd Mid Term/9th Social science 2nd Mid Term question paper.pdf" },
  { title: "9th 2nd Mid Term Tamil", url: "/pdfs/2025-2026/9th/2nd Mid Term/9th Tamil 2nd Mid Term question paper.pdf" },

  // 3RD MID TERM
  { title: "9th 3rd Mid Term English", url: "/pdfs/2025-2026/9th/3rd Mid term/9th English 3rd mid term question paper.pdf" },
  { title: "9th 3rd Mid Term Maths", url: "/pdfs/2025-2026/9th/3rd Mid term/9th Maths 3rd mid term question paper.pdf" },
  { title: "9th 3rd Mid Term Science", url: "/pdfs/2025-2026/9th/3rd Mid term/9th Science 3rd mid term question paper.pdf" },
  { title: "9th 3rd Mid Term Social Science", url: "/pdfs/2025-2026/9th/3rd Mid term/9th Social science 3rd mid term question paper.pdf" },
  { title: "9th 3rd Mid Term Tamil", url: "/pdfs/2025-2026/9th/3rd Mid term/9th Tamil 3rd mid term question paper.pdf" },

  // ANNUAL EXAM
  { title: "9th Annual Exam English", url: "/pdfs/2025-2026/9th/Annual Exam/9th English Annual exam question paper.pdf" },
  { title: "9th Annual Exam Maths", url: "/pdfs/2025-2026/9th/Annual Exam/9th Maths annual exam question paper.pdf" },
  { title: "9th Annual Exam Science", url: "/pdfs/2025-2026/9th/Annual Exam/9th Science annual exam question paper.pdf" },
  { title: "9th Annual Exam Social Science", url: "/pdfs/2025-2026/9th/Annual Exam/9th Social science Annual exam question paper.pdf" },
  { title: "9th Annual Exam Tamil", url: "/pdfs/2025-2026/9th/Annual Exam/9th Tamil annual exam question paper.pdf" },

  // HALF YEARLY
  { title: "9th Half Yearly English", url: "/pdfs/2025-2026/9th/Half Yearly/9th English half yearly question paper.pdf" },
  { title: "9th Half Yearly Maths", url: "/pdfs/2025-2026/9th/Half Yearly/9th mathematics half yearly question paper 25-26.pdf" },
  { title: "9th Half Yearly Science", url: "/pdfs/2025-2026/9th/Half Yearly/9th science Half yearly question paper 25-26.pdf" },
  { title: "9th Half Yearly Social Science", url: "/pdfs/2025-2026/9th/Half Yearly/9th Social science half yearly question paper.pdf" },
  { title: "9th Half Yearly Tamil", url: "/pdfs/2025-2026/9th/Half Yearly/9th tamil half yearly question paper 25-26.pdf" },

  // QUARTERLY
  { title: "9th Quarterly English", url: "/pdfs/2025-2026/9th/Quarterly/9th English Quarterly question paper.pdf" },
  { title: "9th Quarterly Maths", url: "/pdfs/2025-2026/9th/Quarterly/9th Maths Quarterly question paper.pdf" },
  { title: "9th Quarterly Science", url: "/pdfs/2025-2026/9th/Quarterly/9th Science Quarterly question paper.pdf" },
  { title: "9th Quarterly Social Science", url: "/pdfs/2025-2026/9th/Quarterly/9th Social Science Quarterly question paper.pdf" },
  { title: "9th Quarterly Tamil", url: "/pdfs/2025-2026/9th/Quarterly/9th Tamil quarterly exam question paper.pdf" },
],


// --------------------------------------------------
// 10TH STANDARD - 2025-2026
// --------------------------------------------------

"10th-Std-Question-Papers": [

  // 1ST MID TERM
  { title: "10th First Mid Term English", url: "/pdfs/2025-2026/10th/1st MID TERM/10th First Mid Term English Question paper 25-26.pdf" },
  { title: "10th First Mid Term Maths", url: "/pdfs/2025-2026/10th/1st MID TERM/10th First Mid Term Maths Question paper 25-26.pdf" },
  { title: "10th First Mid Term Science", url: "/pdfs/2025-2026/10th/1st MID TERM/10th First Mid Term Science Question paper 25-26.pdf" },
  { title: "10th First Mid Term Social Science", url: "/pdfs/2025-2026/10th/1st MID TERM/10th First Mid Term Social Science.pdf" },
  { title: "10th First Mid Term Tamil", url: "/pdfs/2025-2026/10th/1st MID TERM/10th First Mid Term தமிழ் Question paper 25-26.pdf" },

  // 2ND MID TERM
  { title: "10th 2nd Mid Term English", url: "/pdfs/2025-2026/10th/2nd MID TERM/10th English 2nd Mid Term question paper.pdf" },
  { title: "10th 2nd Mid Term Maths", url: "/pdfs/2025-2026/10th/2nd MID TERM/10th Maths 2nd Mid Term question paper.pdf" },
  { title: "10th 2nd Mid Term Science", url: "/pdfs/2025-2026/10th/2nd MID TERM/10th Science 2nd Mid Term question paper.pdf" },
  { title: "10th 2nd Mid Term Social Science", url: "/pdfs/2025-2026/10th/2nd MID TERM/10th Social science 2nd Mid Term question paper.pdf" },
  { title: "10th 2nd Mid Term Tamil", url: "/pdfs/2025-2026/10th/2nd MID TERM/10th Tamil 2nd Mid Term question paper.pdf" },

  // 3RD REVISION
  { title: "10th 3rd Revision Science", url: "/pdfs/2025-2026/10th/3RD REV/10th Science 3rd revision Question paper.pdf" },
  { title: "10th 3rd Revision Social Science", url: "/pdfs/2025-2026/10th/3RD REV/10th Social science 3rd revision Question paper.pdf" },
  { title: "10th 3rd Revision Tamil", url: "/pdfs/2025-2026/10th/3RD REV/10th Tamil 3rd revision Question paper.pdf" },

  // PUBLIC EXAM
  { title: "10th Public Exam English", url: "/pdfs/2025-2026/10th/PUBLIC/10th English public question paper.pdf" },
  { title: "10th Public Exam Maths", url: "/pdfs/2025-2026/10th/PUBLIC/10th Maths public question paper.pdf" },
  { title: "10th Public Exam Science", url: "/pdfs/2025-2026/10th/PUBLIC/10th Science public question paper.pdf" },
  { title: "10th Public Exam Social Science", url: "/pdfs/2025-2026/10th/PUBLIC/10th Social science public question paper.pdf" },
  { title: "10th Public Exam Tamil", url: "/pdfs/2025-2026/10th/PUBLIC/10th Tamil public question paper.pdf" },

  // QUARTERLY
  { title: "10th Quarterly English", url: "/pdfs/2025-2026/10th/PUBLIC/Quarterly/10th  English quarterly exam 2025-2026.pdf" },
  { title: "10th Quarterly Science", url: "/pdfs/2025-2026/10th/PUBLIC/Quarterly/10th Science quarterly exam 2025-2026.pdf" },
  { title: "10th Quarterly Tamil", url: "/pdfs/2025-2026/10th/PUBLIC/Quarterly/10th Tamil quarterly exam 2025-2026.pdf" },
],


// --------------------------------------------------
// 11TH STANDARD COMMERCE - 2025-2026
// --------------------------------------------------

"11th-Std-Commerce-Question-Papers": [

  // 1ST TERM
  { title: "11th 1st Term Accountancy", url: "/pdfs/2025-2026/11TH COM/1st TERM/11th 1st Mid term Accountancy.pdf" },
  { title: "11th 1st Term Economics", url: "/pdfs/2025-2026/11TH COM/1st TERM/11th 1st Mid Term Economics.pdf" },
  { title: "11th 1st Term Business Maths", url: "/pdfs/2025-2026/11TH COM/1st TERM/11th First Mid Term Business Maths Question paper 25-26.pdf" },
  { title: "11th 1st Term Commerce", url: "/pdfs/2025-2026/11TH COM/1st TERM/11th First Mid Term Commerce Question paper 25-26.pdf" },
  { title: "11th 1st Term Computer Application", url: "/pdfs/2025-2026/11TH COM/1st TERM/11th First Mid Term Computer Application Question paper 25-26.pdf" },
  { title: "11th 1st Term English", url: "/pdfs/2025-2026/11TH COM/1st TERM/11th First Mid Term English Question paper 25-26.pdf" },
  { title: "11th 1st Term Tamil", url: "/pdfs/2025-2026/11TH COM/1st TERM/11th First Mid Term தமிழ் Question paper 25-26.pdf" },

  // 2ND TERM
  { title: "11th 2nd Term Accountancy", url: "/pdfs/2025-2026/11TH COM/2nd TERM/11th Accountancy 2nd Mid Term question paper.pdf" },
  { title: "11th 2nd Term Business Maths", url: "/pdfs/2025-2026/11TH COM/2nd TERM/11th BM 2nd Mid Term question paper.pdf" },
  { title: "11th 2nd Term Computer Application", url: "/pdfs/2025-2026/11TH COM/2nd TERM/11th CA 2nd Mid Term question paper.pdf" },
  { title: "11th 2nd Term Commerce", url: "/pdfs/2025-2026/11TH COM/2nd TERM/11th Commerce 2nd Mid Term question paper.pdf" },
  { title: "11th 2nd Term Economics", url: "/pdfs/2025-2026/11TH COM/2nd TERM/11th Economics 2nd Mid Term question paper.pdf" },
  { title: "11th 2nd Term English", url: "/pdfs/2025-2026/11TH COM/2nd TERM/11th English 2nd Mid Term question paper.pdf" },
  { title: "11th 2nd Term Tamil", url: "/pdfs/2025-2026/11TH COM/2nd TERM/11th Tamil 2nd Mid Term question paper.pdf" },

  // HALF YEARLY
  { title: "11th Half Yearly Accountancy", url: "/pdfs/2025-2026/11TH COM/HALF YEARLY/11th Accountancy half yearly question paper.pdf" },
  { title: "11th Half Yearly Business Maths", url: "/pdfs/2025-2026/11TH COM/HALF YEARLY/11th BM half yearly question paper.pdf" },
  { title: "11th Half Yearly Computer Application", url: "/pdfs/2025-2026/11TH COM/HALF YEARLY/11th CA Half yearly question paper.pdf" },
  { title: "11th Half Yearly Commerce", url: "/pdfs/2025-2026/11TH COM/HALF YEARLY/11th Commerce half yearly question paper.pdf" },
  { title: "11th Half Yearly Economics", url: "/pdfs/2025-2026/11TH COM/HALF YEARLY/11th Economics half yearly question paper.pdf" },
  { title: "11th Half Yearly English", url: "/pdfs/2025-2026/11TH COM/HALF YEARLY/11th English half yearly question paper.pdf" },
  { title: "11th Half Yearly Tamil", url: "/pdfs/2025-2026/11TH COM/HALF YEARLY/11th Tamil half yearly question paper.pdf" },

  // MODEL EXAM
  { title: "11th Model Exam Accountancy", url: "/pdfs/2025-2026/11TH COM/Model exam/11th Accountancy Final & model examination question paper.pdf" },
  { title: "11th Model Exam Business Maths", url: "/pdfs/2025-2026/11TH COM/Model exam/11th BM final & model examination question paper.pdf" },
  { title: "11th Model Exam Commerce", url: "/pdfs/2025-2026/11TH COM/Model exam/11th commerce final & model examination question paper.pdf" },
  { title: "11th Model Exam Economics", url: "/pdfs/2025-2026/11TH COM/Model exam/11th Economics Final & model examination question paper.pdf" },
  { title: "11th Model Exam English", url: "/pdfs/2025-2026/11TH COM/Model exam/11th English Final & model examination question paper.pdf" },
  { title: "11th Model Exam Tamil", url: "/pdfs/2025-2026/11TH COM/Model exam/11th Tamil final & model examination question paper.pdf" },

  // PUBLIC EXAM
  { title: "11th Public Exam Accountancy", url: "/pdfs/2025-2026/11TH COM/PUBLIC EXAM/11th Accountancy common annual examination question paper.pdf" },
  { title: "11th Public Exam Business Maths", url: "/pdfs/2025-2026/11TH COM/PUBLIC EXAM/11th BM common annual examination question paper.pdf" },
  { title: "11th Public Exam Computer Application", url: "/pdfs/2025-2026/11TH COM/PUBLIC EXAM/11th CA common annual examination question paper.pdf" },
  { title: "11th Public Exam Commerce", url: "/pdfs/2025-2026/11TH COM/PUBLIC EXAM/11th commerce common annual examination question paper.pdf" },
  { title: "11th Public Exam Economics", url: "/pdfs/2025-2026/11TH COM/PUBLIC EXAM/11th Economics common annual examination question paper.pdf" },
  { title: "11th Public Exam English", url: "/pdfs/2025-2026/11TH COM/PUBLIC EXAM/11th English common annual examination question paper.pdf" },
  { title: "11th Public Exam Tamil", url: "/pdfs/2025-2026/11TH COM/PUBLIC EXAM/11th Tamil common annual examination question paper.pdf" },

  // QUARTERLY EXAM
  { title: "11th Quarterly Accountancy", url: "/pdfs/2025-2026/11TH COM/QUATERLY EXAM/11th Accountancy Quarterly question paper.pdf" },
  { title: "11th Quarterly Business Maths", url: "/pdfs/2025-2026/11TH COM/QUATERLY EXAM/11th BM Quarterly question paper.pdf" },
  { title: "11th Quarterly Computer Application", url: "/pdfs/2025-2026/11TH COM/QUATERLY EXAM/11th CA Quarterly question paper.pdf" },
  { title: "11th Quarterly Commerce", url: "/pdfs/2025-2026/11TH COM/QUATERLY EXAM/11th Commerce Quarterly question paper.pdf" },
  { title: "11th Quarterly Economics", url: "/pdfs/2025-2026/11TH COM/QUATERLY EXAM/11th Economics Quarterly question paper.pdf" },
  { title: "11th Quarterly English", url: "/pdfs/2025-2026/11TH COM/QUATERLY EXAM/11th English Quarterly question paper.pdf" },
  { title: "11th Quarterly Tamil", url: "/pdfs/2025-2026/11TH COM/QUATERLY EXAM/11th Tamil Quarterly question paper.pdf" },
],
"11th-Std-Science-Question-Papers": [
  // 1ST TERM
  { title: "11th 1st Term Chemistry", url: "/pdfs/2025-2026/11TH SCI/1st TERM/11th 1st Mid term Chemistry.pdf" },
  { title: "11th 1st Term Computer Science", url: "/pdfs/2025-2026/11TH SCI/1st TERM/11th 1st Mid term Computer Science.pdf" },
  { title: "11th 1st Term Physics", url: "/pdfs/2025-2026/11TH SCI/1st TERM/11th 1st Mid Term Physics.pdf" },
  { title: "11th 1st Term Biology", url: "/pdfs/2025-2026/11TH SCI/1st TERM/11th First Mid Term Biology Question paper 25-26.pdf" },
  { title: "11th 1st Term English", url: "/pdfs/2025-2026/11TH SCI/1st TERM/11th First Mid Term English Question paper 25-26.pdf" },
  { title: "11th 1st Term Maths", url: "/pdfs/2025-2026/11TH SCI/1st TERM/11th First Mid Term Maths Question paper 25-26.pdf" },
  { title: "11th 1st Term Tamil", url: "/pdfs/2025-2026/11TH SCI/1st TERM/11th First Mid Term தமிழ் Question paper 25-26.pdf" },

  // 2ND TERM
  { title: "11th 2nd Mid Term Biology", url: "/pdfs/2025-2026/11TH SCI/2nd TERM/11th Biology 2nd Mid Term question paper.pdf" },
  { title: "11th 2nd Mid Term Chemistry", url: "/pdfs/2025-2026/11TH SCI/2nd TERM/11th Chemistry 2nd Mid Term question paper.pdf" },
  { title: "11th 2nd Mid Term Computer Science", url: "/pdfs/2025-2026/11TH SCI/2nd TERM/11th CS 2nd Mid Term question paper.pdf" },
  { title: "11th 2nd Mid Term English", url: "/pdfs/2025-2026/11TH SCI/2nd TERM/11th English 2nd Mid Term question paper.pdf" },
  { title: "11th 2nd Mid Term Maths", url: "/pdfs/2025-2026/11TH SCI/2nd TERM/11th Maths 2nd Mid Term question paper.pdf" },
  { title: "11th 2nd Mid Term Physics", url: "/pdfs/2025-2026/11TH SCI/2nd TERM/11th Physics 2nd Mid Term question paper.pdf" },
  { title: "11th 2nd Mid Term Tamil", url: "/pdfs/2025-2026/11TH SCI/2nd TERM/11th Tamil 2nd Mid Term question paper.pdf" },

  // HALF YEARLY
  { title: "11th Half Yearly Mathematics", url: "/pdfs/2025-2026/11TH SCI/HALF YEARLY/11 Half yearly question paper 25-26 mathematics.pdf" },
  { title: "11th Half Yearly Computer Science", url: "/pdfs/2025-2026/11TH SCI/HALF YEARLY/11th computer science half yearly question paper 25-26.pdf" },
  { title: "11th Half Yearly English", url: "/pdfs/2025-2026/11TH SCI/HALF YEARLY/11th English half yearly question paper.pdf" },
  { title: "11th Half Yearly Biology", url: "/pdfs/2025-2026/11TH SCI/HALF YEARLY/11th half yearly question paper 25-26 biology.pdf" },
  { title: "11th Half Yearly Chemistry", url: "/pdfs/2025-2026/11TH SCI/HALF YEARLY/11th half yearly question paper 25-26 chemistry.pdf" },
  { title: "11th Half Yearly Physics", url: "/pdfs/2025-2026/11TH SCI/HALF YEARLY/11th half yearly question paper 25-26 physics.pdf" },
  { title: "11th Half Yearly Tamil", url: "/pdfs/2025-2026/11TH SCI/HALF YEARLY/11th Tamil half yearly question paper.pdf" },

  // MODEL EXAM
  { title: "11th Computer Science Model Exam", url: "/pdfs/2025-2026/11TH SCI/Model/11th CS Final & Model question paper.pdf" },
  { title: "11th English Model Exam", url: "/pdfs/2025-2026/11TH SCI/Model/11th English Final & model examination question paper.pdf" },
  { title: "11th Biology Model Exam", url: "/pdfs/2025-2026/11TH SCI/Model/11th model exam biology 25-26.pdf" },
  { title: "11th Chemistry Model Exam", url: "/pdfs/2025-2026/11TH SCI/Model/11th model exam chemistry 25-26.pdf" },
  { title: "11th Mathematics Model Exam", url: "/pdfs/2025-2026/11TH SCI/Model/11th model exam mathematics 25-26.pdf" },
  { title: "11th Physics Model Exam", url: "/pdfs/2025-2026/11TH SCI/Model/11th model exam physics 25-26.pdf" },
  { title: "11th Tamil Model Exam", url: "/pdfs/2025-2026/11TH SCI/Model/11th Tamil final & model examination question paper.pdf" },

  // PUBLIC EXAM
  { title: "11th Biology Public Exam", url: "/pdfs/2025-2026/11TH SCI/PUBLIC EXAM/11 annual exam biology 25-26.pdf" },
  { title: "11th Chemistry Public Exam", url: "/pdfs/2025-2026/11TH SCI/PUBLIC EXAM/11th annual exam chemistry 25-26.pdf" },
  { title: "11th Computer Science Public Exam", url: "/pdfs/2025-2026/11TH SCI/PUBLIC EXAM/11th annual exam computer science.pdf" },
  { title: "11th Mathematics Public Exam", url: "/pdfs/2025-2026/11TH SCI/PUBLIC EXAM/11th annual exam mathematics 25-26.pdf" },
  { title: "11th Physics Public Exam", url: "/pdfs/2025-2026/11TH SCI/PUBLIC EXAM/11th annual exam physics 25-26.pdf" },
  { title: "11th English Public Exam", url: "/pdfs/2025-2026/11TH SCI/PUBLIC EXAM/11th English common annual examination question paper.pdf" },
  { title: "11th Tamil Public Exam", url: "/pdfs/2025-2026/11TH SCI/PUBLIC EXAM/11th Tamil common annual examination question paper.pdf" },

  // QUARTERLY EXAM
  { title: "11th Biology Quarterly", url: "/pdfs/2025-2026/11TH SCI/QUATERLY EXAM/11th Biology Quarterly question paper.pdf" },
  { title: "11th Chemistry Quarterly", url: "/pdfs/2025-2026/11TH SCI/QUATERLY EXAM/11th Chemistry Quarterly question paper.pdf" },
  { title: "11th Computer Science Quarterly", url: "/pdfs/2025-2026/11TH SCI/QUATERLY EXAM/11th CS Quarterly question paper.pdf" },
  { title: "11th English Quarterly", url: "/pdfs/2025-2026/11TH SCI/QUATERLY EXAM/11th English Quarterly question paper.pdf" },
  { title: "11th Mathematics Quarterly", url: "/pdfs/2025-2026/11TH SCI/QUATERLY EXAM/11th Maths Quarterly question paper.pdf" },
  { title: "11th Physics Quarterly", url: "/pdfs/2025-2026/11TH SCI/QUATERLY EXAM/11th Physics Quarterly question paper.pdf" },
  { title: "11th Tamil Quarterly", url: "/pdfs/2025-2026/11TH SCI/QUATERLY EXAM/11th Tamil Quarterly question paper.pdf" },
],

"12th-Std-Commerce-Question-Papers": [
  // 1ST MID TERM
  { title: "12th 1st Mid Term Computer Application", url: "/pdfs/2025-2026/12TH COM/1st MID TERM/12th 1st mid term Computer Application.pdf" },
  { title: "12th 1st Mid Term English", url: "/pdfs/2025-2026/12TH COM/1st MID TERM/12th 1st Mid Term English.pdf" },
  { title: "12th 1st Mid Term Accountancy", url: "/pdfs/2025-2026/12TH COM/1st MID TERM/12th Accountancy 1st Mid Term question paper.pdf" },
  { title: "12th 1st Mid Term Business Maths", url: "/pdfs/2025-2026/12TH COM/1st MID TERM/12th First Mid term BM.pdf" },
  { title: "12th 1st Mid Term Commerce", url: "/pdfs/2025-2026/12TH COM/1st MID TERM/12th First Mid Term Commerce Question paper 25-26.pdf" },
  { title: "12th 1st Mid Term Economics", url: "/pdfs/2025-2026/12TH COM/1st MID TERM/12th First Mid term Economics.pdf" },
  { title: "12th 1st Mid Term Tamil", url: "/pdfs/2025-2026/12TH COM/1st MID TERM/12th Tamil 1st Mid Term question paper.pdf" },

  // 1ST REVISION
  { title: "12th 1st Revision Accountancy", url: "/pdfs/2025-2026/12TH COM/1st Revision/12th 1st revision accountancy question paper.pdf" },
  { title: "12th 1st Revision Business Maths", url: "/pdfs/2025-2026/12TH COM/1st Revision/12th 1st revision BM question paper.pdf" },
  { title: "12th 1st Revision Computer Application", url: "/pdfs/2025-2026/12TH COM/1st Revision/12th 1st revision CA question paper.pdf" },
  { title: "12th 1st Revision Commerce", url: "/pdfs/2025-2026/12TH COM/1st Revision/12th 1st revision commerce question paper.pdf" },
  { title: "12th 1st Revision Economics", url: "/pdfs/2025-2026/12TH COM/1st Revision/12th 1st revision economics question paper.pdf" },
  { title: "12th 1st Revision English", url: "/pdfs/2025-2026/12TH COM/1st Revision/12th 1st revision english question paper.pdf" },
  { title: "12th 1st Revision Tamil", url: "/pdfs/2025-2026/12TH COM/1st Revision/12th 1st revision tamil question paper.pdf" },

  // 2ND MID TERM
  { title: "12th 2nd Mid Term Accountancy", url: "/pdfs/2025-2026/12TH COM/2nd MID TERM/12th Accountancy 2nd Mid Term question paper.pdf" },
  { title: "12th 2nd Mid Term Business Maths", url: "/pdfs/2025-2026/12TH COM/2nd MID TERM/12th BM 2nd Mid Term question paper.pdf" },
  { title: "12th 2nd Mid Term Computer Application", url: "/pdfs/2025-2026/12TH COM/2nd MID TERM/12th CA 2nd Mid Term question paper.pdf" },
  { title: "12th 2nd Mid Term Commerce", url: "/pdfs/2025-2026/12TH COM/2nd MID TERM/12th commerce 2nd Mid Term question paper.pdf" },
  { title: "12th 2nd Mid Term Economics", url: "/pdfs/2025-2026/12TH COM/2nd MID TERM/12th Economics 2nd Mid Term question paper.pdf" },
  { title: "12th 2nd Mid Term English", url: "/pdfs/2025-2026/12TH COM/2nd MID TERM/12th English 2nd Mid Term question paper.pdf" },
  { title: "12th 2nd Mid Term Tamil", url: "/pdfs/2025-2026/12TH COM/2nd MID TERM/12th Tamil 2nd Mid Term question paper.pdf" },

  // 2ND REVISION
  { title: "12th 2nd Revision Accountancy", url: "/pdfs/2025-2026/12TH COM/2nd Revision/12th accountancy Final & model examination question paper.pdf" },
  { title: "12th 2nd Revision Business Maths", url: "/pdfs/2025-2026/12TH COM/2nd Revision/12th BM Final & model examination question paper.pdf" },
  { title: "12th 2nd Revision Computer Application", url: "/pdfs/2025-2026/12TH COM/2nd Revision/12th CA Final & model examination question paper.pdf" },
  { title: "12th 2nd Revision Commerce", url: "/pdfs/2025-2026/12TH COM/2nd Revision/12th Commerce Final & model examination question paper.pdf" },
  { title: "12th 2nd Revision Economics", url: "/pdfs/2025-2026/12TH COM/2nd Revision/12th economics Final & model examination question paper.pdf" },
  { title: "12th 2nd Revision English", url: "/pdfs/2025-2026/12TH COM/2nd Revision/12th English final & model examination question paper.pdf" },
  { title: "12th 2nd Revision Tamil", url: "/pdfs/2025-2026/12TH COM/2nd Revision/12th Tamil final & model examination question paper.pdf" },

  // HALF YEARLY
  { title: "12th Half Yearly Accountancy", url: "/pdfs/2025-2026/12TH COM/HALF YEARLY/12th half yearly accountancy question paper.pdf" },
  { title: "12th Half Yearly Business Maths", url: "/pdfs/2025-2026/12TH COM/HALF YEARLY/12th half yearly BM question paper.pdf" },
  { title: "12th Half Yearly Computer Application", url: "/pdfs/2025-2026/12TH COM/HALF YEARLY/12th half yearly CA QUESTION PAPER.pdf" },
  { title: "12th Half Yearly Commerce", url: "/pdfs/2025-2026/12TH COM/HALF YEARLY/12th half yearly commerce question paper.pdf" },
  { title: "12th Half Yearly Economics", url: "/pdfs/2025-2026/12TH COM/HALF YEARLY/12th half yearly economics question paper.pdf" },
  { title: "12th Half Yearly English", url: "/pdfs/2025-2026/12TH COM/HALF YEARLY/12th half yearly english question paper.pdf" },
  { title: "12th Half Yearly Tamil", url: "/pdfs/2025-2026/12TH COM/HALF YEARLY/12th Tamil half yearly question paper.pdf" },

  // ONE MARK
  { title: "12th Accountancy One Mark", url: "/pdfs/2025-2026/12TH COM/One Mark/12th accountancy One marks question paper.pdf" },
  { title: "12th Computer Application One Mark", url: "/pdfs/2025-2026/12TH COM/One Mark/12th CA one marks question paper.pdf" },
  { title: "12th Commerce One Mark", url: "/pdfs/2025-2026/12TH COM/One Mark/12th commerce One marks question paper.pdf" },
  { title: "12th Economics One Mark", url: "/pdfs/2025-2026/12TH COM/One Mark/12th economics one marks question paper.pdf" },
  { title: "12th English One Mark", url: "/pdfs/2025-2026/12TH COM/One Mark/12th english one mark question paper.pdf" },
  { title: "12th Business Maths One Mark", url: "/pdfs/2025-2026/12TH COM/One Mark/12th BM one marks question paper.pdf" },
  { title: "12th Tamil One Mark", url: "/pdfs/2025-2026/12TH COM/One Mark/12th Tamil One marks question paper.pdf" },

  // PUBLIC EXAM
  { title: "12th Accountancy Public Exam", url: "/pdfs/2025-2026/12TH COM/PUBLIC/12th accountancy public question paper 25-26.pdf" },
  { title: "12th Business Maths Public Exam", url: "/pdfs/2025-2026/12TH COM/PUBLIC/12th BM public question paper 25-26.pdf" },
  { title: "12th Computer Application Public Exam", url: "/pdfs/2025-2026/12TH COM/PUBLIC/12th CA public question paper 25-26.pdf" },
  { title: "12th Commerce Public Exam", url: "/pdfs/2025-2026/12TH COM/PUBLIC/12th Commerce public question paper 25-26.pdf" },
  { title: "12th Economics Public Exam", url: "/pdfs/2025-2026/12TH COM/PUBLIC/12th Economics public question paper 25-26.pdf" },
  { title: "12th English Public Exam", url: "/pdfs/2025-2026/12TH COM/PUBLIC/12th English public question paper 25-26.pdf" },
  { title: "12th Tamil Public Exam", url: "/pdfs/2025-2026/12TH COM/PUBLIC/12th Tamil public question paper 25-26.pdf" },

  // QUARTERLY
  { title: "12th Accountancy Quarterly", url: "/pdfs/2025-2026/12TH COM/Quarterly/12th Accountancy Quarterly question paper.pdf" },
  { title: "12th Business Maths Quarterly", url: "/pdfs/2025-2026/12TH COM/Quarterly/12th BM Quarterly question paper.pdf" },
  { title: "12th Computer Application Quarterly", url: "/pdfs/2025-2026/12TH COM/Quarterly/12th CS Quarterly Question answ.pdf" },
  { title: "12th Commerce Quarterly", url: "/pdfs/2025-2026/12TH COM/Quarterly/12th commerce Quarterly question paper.pdf" },
  { title: "12th Economics Quarterly", url: "/pdfs/2025-2026/12TH COM/Quarterly/12th Economics Quarterly question paper.pdf" },
  { title: "12th English Quarterly", url: "/pdfs/2025-2026/12TH COM/Quarterly/12th English Quarterly question paper.pdf" },
  { title: "12th Tamil Quarterly", url: "/pdfs/2025-2026/12TH COM/Quarterly/12th Tamil Quarterly question paper.pdf" },
],

"12th-Std-Science-Question-Papers": [
  // 1ST MID TERM
  { title: "12th 1st Mid Term English", url: "/pdfs/2025-2026/12TH SCI/1st MID TERM/12th 1st Mid Term English.pdf" },
  { title: "12th 1st Mid Term Biology", url: "/pdfs/2025-2026/12TH SCI/1st MID TERM/12th First Mid term Biology.pdf" },
  { title: "12th 1st Mid Term Chemistry", url: "/pdfs/2025-2026/12TH SCI/1st MID TERM/12th First Mid Term Chemistry Question paper 25-26.pdf" },
  { title: "12th 1st Mid Term Computer Science", url: "/pdfs/2025-2026/12TH SCI/1st MID TERM/12th First Mid Term Computer Science Question paper 25-26.pdf" },
  { title: "12th 1st Mid Term Maths", url: "/pdfs/2025-2026/12TH SCI/1st MID TERM/12th First Mid Term Maths Question paper 25-26.pdf" },
  { title: "12th 1st Mid Term Physics", url: "/pdfs/2025-2026/12TH SCI/1st MID TERM/12th First Mid term Physics.pdf" },
  { title: "12th 1st Mid Term Tamil", url: "/pdfs/2025-2026/12TH SCI/1st MID TERM/12th Tamil 1st Mid Term question paper.pdf" },

  // 1ST REVISION
  { title: "12th 1st Revision English", url: "/pdfs/2025-2026/12TH SCI/1ST REV/12th 1st revision english question paper.pdf" },
  { title: "12th 1st Revision Tamil", url: "/pdfs/2025-2026/12TH SCI/1ST REV/12th 1st revision tamil question paper.pdf" },
  { title: "12th 1st Revision Biology", url: "/pdfs/2025-2026/12TH SCI/1ST REV/12th first revision 25-26 biology.pdf" },
  { title: "12th 1st Revision Chemistry", url: "/pdfs/2025-2026/12TH SCI/1ST REV/12th first revision 25-26 chemistry.pdf" },
  { title: "12th 1st Revision Computer Science", url: "/pdfs/2025-2026/12TH SCI/1ST REV/12th first revision 25-26 computer science.pdf" },
  { title: "12th 1st Revision Mathematics", url: "/pdfs/2025-2026/12TH SCI/1ST REV/12th first revision 25-26 mathematics.pdf" },
  { title: "12th 1st Revision Physics", url: "/pdfs/2025-2026/12TH SCI/1ST REV/12th first revision 25-26 physics.pdf" },

  // 2ND MID TERM
  { title: "12th 2nd Mid Term Biology", url: "/pdfs/2025-2026/12TH SCI/2nd MID TERM/12th Biology 2nd Mid Term question paper.pdf" },
  { title: "12th 2nd Mid Term Chemistry", url: "/pdfs/2025-2026/12TH SCI/2nd MID TERM/12th Chemistry 2nd Mid Term question paper.pdf" },
  { title: "12th 2nd Mid Term Computer Science", url: "/pdfs/2025-2026/12TH SCI/2nd MID TERM/12th CS 2nd Mid Term question paper.pdf" },
  { title: "12th 2nd Mid Term English", url: "/pdfs/2025-2026/12TH SCI/2nd MID TERM/12th English 2nd Mid Term question paper.pdf" },
  { title: "12th 2nd Mid Term Maths", url: "/pdfs/2025-2026/12TH SCI/2nd MID TERM/12th Maths 2nd Mid Term question paper.pdf" },
  { title: "12th 2nd Mid Term Physics", url: "/pdfs/2025-2026/12TH SCI/2nd MID TERM/12th Physics 2nd Mid Term question paper.pdf" },
  { title: "12th 2nd Mid Term Tamil", url: "/pdfs/2025-2026/12TH SCI/2nd MID TERM/12th Tamil 2nd Mid Term question paper.pdf" },

  // 2ND REVISION
  { title: "12th 2nd Revision Chemistry", url: "/pdfs/2025-2026/12TH SCI/2ND REV/12 final model chemistry 25-26.pdf" },
  { title: "12th 2nd Revision Biology", url: "/pdfs/2025-2026/12TH SCI/2ND REV/12 final model biology 25-26.pdf" },
  { title: "12th 2nd Revision Mathematics", url: "/pdfs/2025-2026/12TH SCI/2ND REV/12 final model mathematics 25-26.pdf" },
  { title: "12th 2nd Revision Physics", url: "/pdfs/2025-2026/12TH SCI/2ND REV/12 physics final model 25-26.pdf" },
  { title: "12th 2nd Revision Computer Science", url: "/pdfs/2025-2026/12TH SCI/2ND REV/12th CS Final & model exam question paper.pdf" },
  { title: "12th 2nd Revision English", url: "/pdfs/2025-2026/12TH SCI/2ND REV/12th English Final & model examination question paper.pdf" },
  { title: "12th 2nd Revision Tamil", url: "/pdfs/2025-2026/12TH SCI/2ND REV/12th Tamil final & model examination question paper.pdf" },

  // HALF YEARLY
  { title: "12th Half Yearly English", url: "/pdfs/2025-2026/12TH SCI/HALF YEARLY/12th half yearly english question paper.pdf" },
  { title: "12th Half Yearly Computer Science", url: "/pdfs/2025-2026/12TH SCI/HALF YEARLY/12th half yearly paper 25-26 computer science.pdf" },
  { title: "12th Half Yearly Biology", url: "/pdfs/2025-2026/12TH SCI/HALF YEARLY/12th half yearly question paper 25-26 biology.pdf" },
  { title: "12th Half Yearly Chemistry", url: "/pdfs/2025-2026/12TH SCI/HALF YEARLY/12th half yearly question paper 25-26 chemistry.pdf" },
  { title: "12th Half Yearly Mathematics", url: "/pdfs/2025-2026/12TH SCI/HALF YEARLY/12th half yearly question paper 25-26 mathematics.pdf" },
  { title: "12th Half Yearly Physics", url: "/pdfs/2025-2026/12TH SCI/HALF YEARLY/12th half yearly question paper 25-26 physics.pdf" },
  { title: "12th Half Yearly Tamil", url: "/pdfs/2025-2026/12TH SCI/HALF YEARLY/half yearly question paper 25-26  12 tamil.pdf" },

  // ONE MARK
  { title: "12th Chemistry One Mark", url: "/pdfs/2025-2026/12TH SCI/one mark/12th chemistry one mark 25-26.pdf" },
  { title: "12th Computer Science One Mark", url: "/pdfs/2025-2026/12TH SCI/one mark/12th computer science 25-26 one mark.pdf" },
  { title: "12th English One Mark", url: "/pdfs/2025-2026/12TH SCI/one mark/12th english one mark question paper.pdf" },
  { title: "12th Mathematics One Mark", url: "/pdfs/2025-2026/12TH SCI/one mark/12th mathematics one mark 25-26.pdf" },
  { title: "12th Biology One Mark", url: "/pdfs/2025-2026/12TH SCI/one mark/12th one mark biology 25-26.pdf" },
  { title: "12th Physics One Mark", url: "/pdfs/2025-2026/12TH SCI/one mark/12th physics one mark 25-26.pdf" },
  { title: "12th Tamil One Mark", url: "/pdfs/2025-2026/12TH SCI/one mark/12th Tamil One marks question paper.pdf" },

  // PUBLIC EXAM
  { title: "12th Chemistry Public Exam", url: "/pdfs/2025-2026/12TH SCI/PUBLIC EXAM/12 public chemistry 25-26.pdf" },
  { title: "12th Biology Public Exam", url: "/pdfs/2025-2026/12TH SCI/PUBLIC EXAM/12 public question paper 25-26 biology.pdf" },
  { title: "12th Computer Science Public Exam", url: "/pdfs/2025-2026/12TH SCI/PUBLIC EXAM/12 public question paper 25-26 computer science.pdf" },
  { title: "12th Physics Public Exam", url: "/pdfs/2025-2026/12TH SCI/PUBLIC EXAM/12 public question paper physics 25-26.pdf" },
  { title: "12th English Public Exam", url: "/pdfs/2025-2026/12TH SCI/PUBLIC EXAM/12th English public question paper 25-26.pdf" },
  { title: "12th Mathematics Public Exam", url: "/pdfs/2025-2026/12TH SCI/PUBLIC EXAM/12th public question paper 25-26 mathematics.pdf" },
  { title: "12th Tamil Public Exam", url: "/pdfs/2025-2026/12TH SCI/PUBLIC EXAM/12th Tamil public question paper 25-26.pdf" },

  // QUARTERLY
  { title: "12th Biology Quarterly", url: "/pdfs/2025-2026/12TH SCI/QUARTERLY/12th Biology Quarterly question paper.pdf" },
  { title: "12th Chemistry Quarterly", url: "/pdfs/2025-2026/12TH SCI/QUARTERLY/12th Chemistry Quarterly question paper.pdf" },
  { title: "12th Computer Science Quarterly", url: "/pdfs/2025-2026/12TH SCI/QUARTERLY/12th CS Quarterly Question answ.pdf" },
  { title: "12th English Quarterly", url: "/pdfs/2025-2026/12TH SCI/QUARTERLY/12th English Quarterly question paper.pdf" },
  { title: "12th Mathematics Quarterly", url: "/pdfs/2025-2026/12TH SCI/QUARTERLY/12th Maths Quarterly question paper.pdf" },
  { title: "12th Physics Quarterly", url: "/pdfs/2025-2026/12TH SCI/QUARTERLY/12th Physics Quarterly Question paper.pdf" },
  { title: "12th Tamil Quarterly", url: "/pdfs/2025-2026/12TH SCI/QUARTERLY/12th Tamil Quarterly question paper.pdf" },
],


};



export default function NoteResources() {
  const { subject } = useParams<{ subject: string }>();

  const navigate = useNavigate();

  const [searchParams] = useSearchParams();

  const selectedYear =
    searchParams.get("year") === "2025-2026"
      ? "2025-2026"
      : "2024-2025";

  const selectedResources =
    selectedYear === "2025-2026"
      ? notesResources2025
      : notesResources2024;

  const resources = selectedResources[subject || ""] || [];

  const handleView = (url: string) => {
    window.open(
      encodeURI(url),
      "_blank",
      "noopener,noreferrer"
    );
  };

  const handleDownload = (url: string) => {
    const link = document.createElement("a");

    link.href = encodeURI(url);
    link.download = url.split("/").pop() || "question-paper.pdf";

    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const formatSubject = (value: string) => {
    return value
      .replace(/-/g, " ")
      .replace(/Question Papers/g, "");
  };

  return (
    <div className="p-6 sm:p-10 md:p-12">

      {/* Back Button */}
      <button
        type="button"
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-purple-700 hover:text-purple-900 mb-6 font-medium"
      >
        <ArrowLeft className="w-5 h-5" />
        Back
      </button>

      {/* Heading */}
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-bold text-[#0B2C4D]">
          {formatSubject(subject || "")}
        </h1>

        <p className="text-gray-500 mt-2">
          Government Question Papers - {selectedYear}
        </p>
      </div>

      {/* Resource List */}
      {resources.length === 0 ? (
        <div className="border rounded-lg p-6 text-center">
          <p className="text-gray-600">
            No question papers are available for this class yet.
          </p>
        </div>
      ) : (
        <ul className="space-y-4">
          {resources.map((res, idx) => (
            <li
              key={`${res.url}-${idx}`}
              className="border border-gray-100 rounded-lg p-4 shadow-sm flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 hover:shadow-md transition"
            >
              {/* Title */}
              <span className="text-[#0B2C4D] font-medium">
                📄 {res.title}
              </span>

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row gap-2">

                <button
                  type="button"
                  onClick={() => handleView(res.url)}
                  className="bg-blue-500 text-white px-5 py-2 rounded-md hover:bg-blue-600 transition w-full sm:w-auto"
                >
                  View
                </button>

                <button
                  type="button"
                  onClick={() => handleDownload(res.url)}
                  className="bg-green-600 text-white px-5 py-2 rounded-md hover:bg-green-700 transition w-full sm:w-auto"
                >
                  Download
                </button>

              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}