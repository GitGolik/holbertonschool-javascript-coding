interface MajorCredits {
  credit: number;
  brand: 'MajorCredits';
}

interface MinorCredits {
  credit: number;
  brand: 'MinorCredits';
}

function sumMajorCredits(subject1: MajorCredits, subject2: MajorCredits): MajorCredits {
  return {
    credit: subject1.credit + subject2.credit,
    brand: 'MajorCredits',
  };
}

function sumMinorCredits(subject1: MinorCredits, subject2: MinorCredits): MinorCredits {
  return {
    credit: subject1.credit + subject2.credit,
    brand: 'MinorCredits',
  };
}
