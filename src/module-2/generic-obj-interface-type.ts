{
  //! generic interface------------------------------
  interface Developer<T, X = null> {
    name: string;
    computer: {
      brand: string;
      model: string;
      releaseYear: number;
    };
    smartWatch: T;
    bike?: X;
  }

  // poorDeveloper-----------------------
  interface EsmartWatch {
    brand: string;
    model: string;
    display: string;
  }
  //const poorDeveloper: Developer<EsmartWatch, null> = X = null 
  const poorDeveloper: Developer<EsmartWatch> = {
    name: "Poor Developer",
    computer: {
      brand: "Asus",
      model: "X-394RS",
      releaseYear: 336,
    },
    smartWatch: {
      brand: "Emilab",
      model: "kew388",
      display: "SRS-24",
    },
  };

  // richDeveloper---------------------------------
  type EsmartWatch2 = {
    brand: string;
    model: string;
    heartTrack: boolean;
    sleepTrack: boolean;
  };

  interface Bike {
    model: string;
  }
  const richDeveloper: Developer<EsmartWatch2, Bike> = {
    name: "Rich Developer",
    computer: {
      brand: "HP",
      model: "X-394RS",
      releaseYear: 44436,
    },
    smartWatch: {
      brand: "RRED-33",
      model: "343BDSK",
      heartTrack: true,
      sleepTrack: true,
    },
    bike: {
      model: "238022EEE",
    },
  };
}
