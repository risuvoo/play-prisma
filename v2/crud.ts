import { prisma } from "./lib/prisma";

async function run() {
    // Create User
    // const createUser = await prisma.user.create({
    //     data: {
    //         name: 'Abu Bokkor Siddik',
    //         email: 'siddik@gmail.com'
    //     }
    // })
    // console.log("Create uesr:", createUser);

    // Create Post for user id = 1
    // const createPost = await prisma.post.create({
    //     data: {
    //         title: 'This is my new post',
    //         content: 'This is a big content',
    //         authorId: 1
    //     }
    // })
    // console.log("Created Post", createPost);

    // Create profile
    // const createdProfile = await prisma.profile.create({
    //     data: {
    //         bio: 'rafiqul bio',
    //         userId: 1
    //     }
    // })
    // console.log("Created Profile", createdProfile);

    // retrive all users
    // const users = await prisma.user.findMany({
    //     include: {
    //         posts: true,
    //         profile: true
    //     }
    // });
    // const users = await prisma.user.findMany({
    //     select: {
    //         posts: true,
    //         profile: true
    //     }
    // });
    // TODO: If you use include then data show with main data and extra data, If you use select then only show selected data
    // console.dir(users, { depth: Infinity });

    // Update user data
    // const updateUser = await prisma.profile.update({
    //     where: {
    //         userId: 1
    //     },
    //     data: {
    //         bio: 'Web Developer',
    //         dateOfBirth: '2026-01-18T15:23:46.380Z'
    //     },
    //     select: {
    //         id: true,
    //         bio: true,
    //         user: {
    //             select: {
    //                 id: true
    //             }
    //         }
    //     }
    // })
    // console.log("updated user", updateUser);

    // Delete User
    // const deleteUser = await prisma.user.delete({
    //     where: {
    //         id: 1
    //     }
    // })
    // console.log("Delete User", deleteUser) // ❌ error because user has post and profile with relation user and profile table
    // const deleteUser = await prisma.user.delete({
    //     where: {
    //         id: 2
    //     }
    // })
    // console.log("Delete User", deleteUser) // ✅ success because user doesn't any post and profile

    // Upsert (If data exist then update or if data not exist then create)
    // const user = await prisma.user.upsert({
    //     where: {
    //         email: "siddik@gmail.com",
    //     },
    //     update: {
    //         name: 'New Siddik'
    //     },
    //     create: {
    //         name: 'New Siddik',
    //         email: "siddik@gmail.com"
    //     }
    // })
    // console.log("user", user);

}
run();