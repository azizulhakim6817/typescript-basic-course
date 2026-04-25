{
  //! Utility type ----------------------
  /*
Pick<T, K>      → নির্দিষ্ট প্রপার্টি বেছে নাও       🎯
Omit<T, K>      → নির্দিষ্ট প্রপার্টি বাদ দাও        ❌
Required<T>     → সব প্রপার্টি বাধ্যতামূলক করো      ✅
Partial<T>      → সব প্রপার্টি optional করো          ❓
Readonly<T>     → সব প্রপার্টি পরিবর্তন অযোগ্য করো  🔒
Record<K, V>    → Key-Value দিয়ে object বানাও        📦
ReturnType<T>   → ফাংশনের return টাইপ বের করো       🔄
Parameters<T>   → ফাংশনের parameter টাইপ বের করো    📥
Exclude<T, U>   → Union থেকে টাইপ বাদ দাও           ➖
Extract<T, U>   → Union থেকে টাইপ বেছে নাও          ➕
NonNullable<T>  → null ও undefined বাদ দাও           🚫
*/

  type Person = {
    name: string;
    age: number;
    email?: string;
    contactNo: string;
  };

  //! Pic type ------------------->
  /* Pick  → তালিকায় যা আছে তা রাখো  */
  type NameAge = Pick<Person, "name" | "age">;

  //! Omit------------------------------
  /* নির্দিষ্ট প্রপার্টি বাদ দাও */
  type ContactInfo = Omit<Person, "name" | "age">;

  //! Required------------------------------
  /* কোনো টাইপের সব প্রপার্টি যদি optional (?) থাকে, Required সেগুলোকে বাধ্যতামূলক বানিয়ে দেয়।
  সব ? চিহ্ন উঠে গেছে — এখন সব প্রপার্টি দেওয়া বাধ্যতামূলক।  */
  type PersonRequired = Required<Person>;

  //! Partial------------------------------
  /* কোনো টাইপের সব প্রপার্টিকে optional (?) বানিয়ে দেয়। মানে কোনো প্রপার্টি না দিলেও error হবে না।*/
  type PersonPartial = Partial<Person>;

  /* //! Readonly-------------------------------
  /* কোনো টাইপের সব প্রপার্টিকে পরিবর্তন অযোগ্য বানিয়ে দেয়। একবার মান দেওয়ার পর আর বদলানো যাবে না। */
  type PersonReadonly = Readonly<Person>;

  /* //! Record-------------------------------
  /* কোনো টাইপের সব প্রপার্টিকে পরিবর্তন অযোগ্য বানিয়ে দেয়। একবার মান দেওয়ার পর আর বদলানো যাবে না। */

  type PersonRecord = Record<string, string>;
  const myObject: PersonRecord = {
    name: "Azizul Hakim",
    email: "azizulhakim@gmail.com",
    contact: "0183283032",
  };
  // string and unknow-------------------
  type MYRecord = Record<string, unknown>;
  const myObject1: MYRecord = {
    id: "2938",
    name: "Azizul Hakim",
    email: "azizulhakim@gmail.com",
    contact: "10831283",
  };
}
