export interface AptitudeQuestion {
  id: number;
  category: string;
  question: string;
  options: string[];
  correct: string; // 'A' | 'B' | 'C' | 'D'
  explanation: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

export const aptitudeQuestionsData: AptitudeQuestion[] = [
  {
    id: 1,
    category: 'Average',
    question: 'A set of 13 numbers has an average of 40. If the average of the first seven numbers is 35 and the average of the last seven numbers is 46, what is the seventh number?',
    options: ['A) 43', 'B) 45', 'C) 47', 'D) 50'],
    correct: 'C',
    explanation: 'Sum of all 13 numbers = 13 * 40 = 520.\nSum of first 7 numbers = 7 * 35 = 245.\nSum of last 7 numbers = 7 * 46 = 322.\nSum of first 7 + Sum of last 7 = 245 + 322 = 567.\nSince the 7th number is counted in both, 7th number = 567 - 520 = 47.',
    difficulty: 'Medium'
  },
  {
    id: 2,
    category: 'Time & Distance',
    question: 'Two towns P & Q are 275 km apart. A motorcycle rider starts from P towards Q at 8 a.m. at the speed of 25 km/hr. Another rider starts from Q towards P at 9 a.m. at the speed of 20 km/hr. Find at what time they will cross each other?',
    options: ['A) 11 a.m.', 'B) 12 p.m.', 'C) 1:30 p.m.', 'D) 2:30 p.m.'],
    correct: 'D',
    explanation: 'At 9 a.m., rider from P has traveled 25 km (1 hour * 25 km/h). Remaining distance = 275 - 25 = 250 km.\nRelative speed when moving in opposite directions = 25 + 20 = 45 km/hr.\nTime to meet = Remaining Distance / Relative Speed = 250 / 45 = 5 hours 33 minutes after 9 a.m. = 2:33 p.m. (approx 2:30 p.m.).',
    difficulty: 'Medium'
  },
  {
    id: 3,
    category: 'Time & Work',
    question: 'Reema can complete a piece of work in 12 days while Seema can do the same work in 18 days. If they both work together, then how many days will be required to finish the work?',
    options: ['A) 6.8 days', 'B) 7.2 days', 'C) 7.5 days', 'D) 8 days'],
    correct: 'B',
    explanation: "Reema's 1-day work = 1/12.\nSeema's 1-day work = 1/18.\nCombined 1-day work = 1/12 + 1/18 = 5/36.\nDays required to finish = 36/5 = 7.2 days.",
    difficulty: 'Easy'
  },
  {
    id: 4,
    category: 'HCF & LCM',
    question: 'The H.C.F. and L.C.M. of two numbers are 12 and 336 respectively. If one number is 84, find the other number.',
    options: ['A) 36', 'B) 44', 'C) 48', 'D) 52'],
    correct: 'C',
    explanation: 'We know that Product of two numbers = H.C.F. * L.C.M.\nOther number = (H.C.F. * L.C.M.) / Given number = (12 * 336) / 84 = 48.',
    difficulty: 'Easy'
  },
  {
    id: 5,
    category: 'Train',
    question: 'A train 120 m long is running at 60 km/hr. How long will it take to cross a platform 180 m long?',
    options: ['A) 12 seconds', 'B) 15 seconds', 'C) 18 seconds', 'D) 20 seconds'],
    correct: 'C',
    explanation: 'Total distance to cover = Length of train + Length of platform = 120 + 180 = 300 meters.\nSpeed of train = 60 km/hr = 60 * 5/18 = 50/3 m/s.\nTime taken = Distance / Speed = 300 / (50/3) = (300 * 3) / 50 = 18 seconds.',
    difficulty: 'Medium'
  },
  {
    id: 6,
    category: 'Ages',
    question: 'The ratio of the present ages of a mother and her daughter is 7:1. Four years ago, the ratio was 19:1. What is the mother\'s present age?',
    options: ['A) 36 years', 'B) 40 years', 'C) 42 years', 'D) 45 years'],
    correct: 'C',
    explanation: 'Let mother\'s present age be 7x and daughter\'s age be x.\nFour years ago: (7x - 4) / (x - 4) = 19 / 1.\n7x - 4 = 19x - 76.\n12x = 72 => x = 6.\nMother\'s present age = 7x = 7 * 6 = 42 years.',
    difficulty: 'Medium'
  },
  {
    id: 7,
    category: 'Profit & Loss',
    question: 'An article is sold at a gain of 15%. Had it been sold for Rs.120 more, the gain would have been 20%. Find the Cost Price of the article.',
    options: ['A) Rs.2000', 'B) Rs.2400', 'C) Rs.2500', 'D) Rs.3000'],
    correct: 'B',
    explanation: 'Difference in percentage profit = 20% - 15% = 5% of Cost Price.\nSince this 5% corresponds to Rs.120,\nCost Price = (120 / 5) * 100 = Rs.2400.',
    difficulty: 'Medium'
  },
  {
    id: 8,
    category: 'Permutations & Combinations',
    question: 'In how many different ways can the letters of the word "LEADER" be arranged?',
    options: ['A) 720', 'B) 360', 'C) 180', 'D) 90'],
    correct: 'B',
    explanation: 'The word "LEADER" contains 6 letters, where "E" is repeated 2 times.\nNumber of arrangements = 6! / 2! = (720) / 2 = 360.',
    difficulty: 'Medium'
  },
  {
    id: 9,
    category: 'Ratio & Proportion',
    question: 'If A:B = 2:3 and B:C = 4:5, find the combined ratio A:B:C.',
    options: ['A) 8:12:15', 'B) 6:9:15', 'C) 8:10:15', 'D) 4:6:10'],
    correct: 'A',
    explanation: 'Multiply A:B by 4: A:B = 8:12.\nMultiply B:C by 3: B:C = 12:15.\nCombined ratio A:B:C = 8:12:15.',
    difficulty: 'Easy'
  },
  {
    id: 10,
    category: 'Area',
    question: 'Find the area of a right-angled triangle whose base is 12 cm and hypotenuse is 13 cm.',
    options: ['A) 30 sq.cm', 'B) 60 sq.cm', 'C) 78 sq.cm', 'D) 90 sq.cm'],
    correct: 'A',
    explanation: 'By Pythagoras theorem, Height = sqrt(13^2 - 12^2) = sqrt(169 - 144) = sqrt(25) = 5 cm.\nArea of triangle = 0.5 * Base * Height = 0.5 * 12 * 5 = 30 sq.cm.',
    difficulty: 'Easy'
  },
  {
    id: 11,
    category: 'Simple Interest & Compound Interest',
    question: 'A sum of money doubles itself in 8 years at Simple Interest. In how many years will it triple itself?',
    options: ['A) 12 years', 'B) 16 years', 'C) 20 years', 'D) 24 years'],
    correct: 'B',
    explanation: 'Doubling means Interest earned = Principal P.\nSince I = P in 8 years, the rate of interest is 100/8 = 12.5%.\nTripling means Interest earned = 2P.\nTime to earn 2P interest = 2P / (P * 12.5%) = 16 years.',
    difficulty: 'Medium'
  },
  {
    id: 12,
    category: 'Probability',
    question: 'Two dice are thrown simultaneously. What is the probability that the sum of the numbers on the two dice is a prime number?',
    options: ['A) 5/12', 'B) 7/12', 'C) 1/2', 'D) 5/18'],
    correct: 'A',
    explanation: 'Total outcomes = 36.\nPrime sums possible: 2, 3, 5, 7, 11.\nOutcomes with sum 2: (1,1) [1]\nOutcomes with sum 3: (1,2), (2,1) [2]\nOutcomes with sum 5: (1,4), (2,3), (3,2), (4,1) [4]\nOutcomes with sum 7: (1,6), (2,5), (3,4), (4,3), (5,2), (6,1) [6]\nOutcomes with sum 11: (5,6), (6,5) [2]\nTotal prime sum outcomes = 1 + 2 + 4 + 6 + 2 = 15.\nProbability = 15/36 = 5/12.',
    difficulty: 'Hard'
  },
  {
    id: 13,
    category: 'Pipes & Cisterns',
    question: 'A pipe can fill a tank in 10 hours. Due to a leak, it takes 12 hours to fill. How long will the leak take to empty the full tank?',
    options: ['A) 48 hours', 'B) 60 hours', 'C) 72 hours', 'D) 80 hours'],
    correct: 'B',
    explanation: 'Pipe rate = 1/10.\nNet rate with leak = 1/12.\nLeak rate = 1/10 - 1/12 = 1/60.\nThus, leak alone takes 60 hours to empty.',
    difficulty: 'Easy'
  },
  {
    id: 14,
    category: 'Discount',
    question: 'If the true discount on Rs.4510 due 6 months hence is Rs.110, the rate of interest is:',
    options: ['A) 4%', 'B) 5%', 'C) 6%', 'D) 8%'],
    correct: 'B',
    explanation: 'Present Value (P.V.) = Amount - True Discount = 4510 - 110 = Rs.4400.\nS.I. on P.V. for 6 months = True Discount.\n110 = (4400 * R * 0.5) / 100 => 110 = 22 * R => R = 5% per annum.',
    difficulty: 'Medium'
  },
  {
    id: 15,
    category: 'Clocks & Calendars',
    question: 'Find the angle between the hour hand and the minute hand of a clock when the time is 5:45.',
    options: ['A) 92.5°', 'B) 97.5°', 'C) 102.5°', 'D) 107.5°'],
    correct: 'B',
    explanation: 'Hour hand position at 5:45 = (5 * 30) + (45 * 0.5) = 150 + 22.5 = 172.5 degrees.\nMinute hand position = 45 * 6 = 270 degrees.\nAngle = 270 - 172.5 = 97.5 degrees.',
    difficulty: 'Medium'
  },
  {
    id: 16,
    category: 'Height and Distance',
    question: 'The angle of elevation of the sun is 60°. Find the length of the shadow of a man who is 180 cm tall.',
    options: ['A) 60√3 cm', 'B) 90√3 cm', 'C) 120√3 cm', 'D) 180√3 cm'],
    correct: 'A',
    explanation: 'Let shadow length be x. tan(60°) = Height / Shadow = 180 / x.\n√3 = 180 / x => x = 180 / √3 = 60√3 cm.',
    difficulty: 'Easy'
  },
  {
    id: 17,
    category: 'Volume & Surface',
    question: 'Find the number of cubes of 2cm edge required to fill a cubical box of 2m edge.',
    options: ['A) 1,000', 'B) 10,000', 'C) 1,000,000', 'D) 10,000,000'],
    correct: 'C',
    explanation: 'Volume of cubical box = 2m * 2m * 2m = 200cm * 200cm * 200cm = 8,000,000 cm³.\nVolume of small cube = 2cm * 2cm * 2cm = 8 cm³.\nNumber of cubes = 8,000,000 / 8 = 1,000,000.',
    difficulty: 'Easy'
  },
  {
    id: 18,
    category: 'Percentage',
    question: 'When 35 is subtracted from a number, it reduces to its 80%. Find the four-fifth (80%) of that number.',
    options: ['A) 110', 'B) 120', 'C) 130', 'D) 140'],
    correct: 'D',
    explanation: 'Let the number be x. x - 35 = 0.8x => 0.2x = 35 => x = 175.\nFour-fifth (80%) of that number = 0.8 * 175 = 140.',
    difficulty: 'Easy'
  }
];
