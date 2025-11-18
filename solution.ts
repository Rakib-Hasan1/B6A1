
type Value = string | number | boolean;
const formatValue = (value: Value): Value => {
  if (typeof value === "string") {
    return value.toUpperCase();
  } else if (typeof value === "number") {
    return value * 10;
  } else {
    return !value;
  }
};



type Length = string | (number | string)[];
const getLength = (value: Length): number => {
  if (Array.isArray(value)) {
    return value.length;
  } else {
    return value.length;
  }
};



class Person {
  name: string;
  age: number;

  constructor(name: string, age: number) {
    this.name = name;
    this.age = age;
  }

  getDetails(): string {
    return `Name: ${this.name}, Age: ${this.age}`;
  }
}



type Books = {
  title: string;
  rating: number;
};
const filterByRating = (items: Books[]): Books[] => {
  let filteredItems: Books[] = [];
  items.map((item) => {
    if (item.rating >= 4) {
      filteredItems.push(item);
    }
  });
  return filteredItems;
};



type User = {
  id: number;
  name: string;
  email: string;
  isActive: boolean;
};
const filterActiveUsers = (users: User[]): User[] => {
  const filteredUser = users.filter((user) => {
    if (user.isActive) {
      return user;
    }
  });
  return filteredUser;
};



interface Book {
  title: string;
  author: string;
  publishedYear: number;
  isAvailable: boolean;
}
const printBookDetails = (book: Book): void => {
  console.log(
    `Title: ${book.title}, Author: ${book.author}, Published: ${
      book.publishedYear
    }, Available: ${book.isAvailable ? "Yes" : "No"}`
  );
};




type ArrInput = (number | string)[];
const getUniqueValues = (arr1: ArrInput, arr2: ArrInput): ArrInput => {
  const uniqueArr: ArrInput = [];

  for (let i = 0; i < arr1.length; i++) {
    const item = arr1[i];
    uniqueArr.push(item);
  }

  for (let i = 0; i < arr2.length; i++) {
    const item = arr2[i];

    let exists = false;

    for (let j = 0; j < uniqueArr.length; j++) {
      if (uniqueArr[j] === item) {
        exists = true;
        break;
      }
    }
    if (!exists) {
      uniqueArr.push(item);
    }
  }
  return uniqueArr;
};





type Products = {
  name: string;
  price: number;
  quantity: number;
  discount?: number;
};

const calculateTotalPrice = (products: Products[]): number => {
  return products.reduce((acc, product) => {
    let total = product.price * product.quantity;
    if (product.discount !== undefined) {
      total = total - (total * product.discount) / 100;
    }

    return acc + total;
  }, 0);
};

