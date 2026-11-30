import {test} from "@playwright/test"

test("test1", async()=>{
    console.log("add user")
})

test("test2", async()=>{
    console.log("edit user")
})

test("test3", async()=>{
    console.log("Delete user")
})

// test.beforeEach(async()=>{
//     console.log("login");
//     console.log("ready for action");

// })
// test.beforeAll(async()=>{
//     console.log("login");
//     console.log("ready for action");

// })

test.afterAll(async()=>{
    console.log("login");
    console.log("ready for action");

})