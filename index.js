import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const main = async () => {
  // single user =========
  //   const user = await prisma.user.create({
  //     data: {
  //       name: "John Doe",
  //       email: "john.doe@example.com",
  //     },
  //   });
  //   console.log(user);

  // multiple user =========
  //   const users = await prisma.user.createMany({
  //     data: [
  //       {
  //         name: "New User",
  //         email: "new.user@example.com",
  //       },
  //       {
  //         name: "New User 2",
  //         email: "new.user2@example.com",
  //       },
  //     ],
  //   });
  //   console.log(users);

  // read users ===========
  //   const users = await prisma.user.findMany();
  //   console.log(users);
  // single user by id
  //   const user = await prisma.user.findUnique({
  //     where: {
  //       id: 2, // find only unique type table colum key : value
  //     },
  //   });
  //   console.log(user);

  // find second user by name ==========
  //   const user = await prisma.user.findMany({
  //     where: { name: "New User 2" },
  //   });
  //   console.log(user);

  //   update user ========== NOTE: when update single user then where key is should be unique key ex:id
  //   const updatedUser = await prisma.user.update({
  //     where: { id: 2 },
  //     data: { name: "New User 2 Updated" },
  //   });
  //   console.log(updatedUser);

  // update many users ==========
  //   const updatedUsers = await prisma.user.updateMany({
  //     where: { name: "New User 2 Updated" },
  //     data: { email: "new.user2update@example.com" },
  //   });
  //   console.log(updatedUsers);

  // delete user ==========
  //   const deletedUser = await prisma.user.delete({
  //     where: { id: 3 },
  //   });
  //   console.log(deletedUser);

  // delete many users ==========
  const deletedUsers = await prisma.user.deleteMany({
    where: [{ id: 4 }, { id: 5 }],
  });
  console.log(deletedUsers);
};

main()
  .catch((e) => console.error(e))
  .finally(async () => {
    await prisma.$disconnect();
  });
