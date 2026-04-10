import { use } from "react";
import User from "./User";

const Users2 = ({ user2Promise }) => {
  const userData = use(user2Promise);
  //   console.log("This is users 2 data", userData);
  return (
    <div>
      <h1>This is users 2</h1>
      {userData.map((user) => (
        <User user={user} key={user.id}></User>
      ))}
    </div>
  );
};

export default Users2;
