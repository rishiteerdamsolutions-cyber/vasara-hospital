export type DoctorProfile = {
  slug: string;
  name: string;
  qualifications: string;
  specialtyTe: string;
  specialtyEn: string;
  department: string;
};

export const doctors = [
  {
    slug: 'dr-n-mahesh-babu',
    name: 'Dr. N. Mahesh Babu',
    qualifications: 'M.S. (ENT)',
    specialtyTe: 'చెవి, ముక్కు, గొంతు, తల & మెడ శస్త్ర చికిత్స నిపుణులు',
    specialtyEn: 'Ear, Nose, Throat, Head & Neck Surgery Specialist',
    department: 'ENT',
  },
  {
    slug: 'dr-n-jyothi',
    name: 'Dr. N. Jyothi',
    qualifications: 'M.S. (OBG)',
    specialtyTe: 'ప్రసూతి మరియు స్త్రీల శస్త్ర చికిత్స నిపుణులు',
    specialtyEn: 'Obstetrics and Gynecology Surgery Specialist',
    department: 'Gynecology',
  },
  {
    slug: 'dr-aruna-katari',
    name: 'Dr. Aruna Katari',
    qualifications: 'M.S. (General Surgeon)',
    specialtyTe: 'జనరల్ సర్జన్',
    specialtyEn: 'General Surgeon',
    department: 'General Surgery',
  },
  {
    slug: 'dr-k-ravikanth',
    name: 'Dr. K. Ravikanth',
    qualifications: 'M.S. (Ortho)',
    specialtyTe: 'ఎముకలు మరియు కీళ్ళ వ్యాధి నిపుణులు',
    specialtyEn: 'Orthopedics / Bones and Joints Specialist',
    department: 'Orthopaedics',
  },
  {
    slug: 'dr-g-srikanth',
    name: 'Dr. G. Srikanth',
    qualifications: 'MD (General Physician)',
    specialtyTe: 'జనరల్ ఫిజీషియన్',
    specialtyEn: 'General Physician',
    department: 'General Medicine',
  },
] satisfies DoctorProfile[];

export function getDoctorBySlug(slug: string) {
  return doctors.find((doctor) => doctor.slug === slug);
}
