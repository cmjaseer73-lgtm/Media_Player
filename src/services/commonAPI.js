import axios from "axios";

const commonApi=async(httpMethod,URL,DATA)=>{////COMPONENTS WHO NEEDED ARE PASSING THIS DATAS

    const requestCon={////THE CONFIURATION=> USES THE PASSED httpMethod ,URL, DATA from arguments
        method:httpMethod,
        url:URL,
        data:DATA
    }

   return await axios(requestCon).then(res=>{
    // console.log(res);
    /////api call is an asynchronuos call (may happen some delay). SO IMMEDIATE RETURN CAN CAUSE ERROR - SO PUTTING AWAIT KEYWORD
        return res
    }).catch(err=>{
        return err
    })
}
export default commonApi