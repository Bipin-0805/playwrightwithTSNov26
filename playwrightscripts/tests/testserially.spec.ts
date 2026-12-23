import { test, expect} from '@playwright/test';


test.describe("execute 10 testcases",()=>{
    test.describe.configure({mode:'serial'});

    test("test 1",async()=>{
         console.log("Test1")
    })

    test("test 2",async()=>{
         console.log("Test2")
    })

    test("test 3",async()=>{
          console.log("Test3")
    })

})
