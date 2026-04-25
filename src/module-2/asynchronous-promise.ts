{
  //! node.js featch from server all data --> Promise reture ------------
  type User3 = {
    userId: number;
    id: number;
    title: string;
    email: string;
    completed: boolean;
  };
  const dataFatch = async (): Promise<User3> => {
    const res = await fetch("https://jsonplaceholder.typicode.com/todos/1");
    if (!res.ok) {
      console.log(`Faild to fatch data.`);
    }
    const data = await res.json();
    console.log(data);
    return data;
  };
  dataFatch();

  //! asynchronous prominse---------------------------
  const creatPromise = (): Promise<string> => {
    return new Promise<string>((resolve, reject) => {
      const data = "something"; // reject("error")
      if (data) {
        resolve(data);
      } else {
        reject(data);
      }
    });
  };

  const showData = async (): Promise<string> => {
    const data: string = await creatPromise();
    //console.log(data);
    return data;
  };

  showData();

  //! object ----------------------------------------
  type User = {
    id: number;
    name: string;
    email: string;
  };
  const userPromise = (): Promise<User> => {
    return new Promise<User>((resolve, reject) => {
      const data: User = {
        id: 12342,
        name: "Azizul Hakim",
        email: "azizulhakim@gmail.com",
      };
      if (data) {
        resolve(data);
      } else {
        reject("Error user is not find data");
      }
    });
  };

  setTimeout(() => {
    const userShowFind = async (): Promise<User> => {
      const res: User = await userPromise();
      console.log(res);
      return res;
    };
    userShowFind();
  }, 1000);

  //* npm i -g ts-node-dev
  //* ts-node-dev --respawn --transpile-only asynchronous-promise.ts
}
