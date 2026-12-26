import axios from 'axios';

export async function callApi(authOptions) {
  console.log(authOptions);
  let response = {};
  await axios(authOptions)
    .then(res => {
      console.log(res);
      response = res.data;
    })
    .catch(error => {
      response = error.response.data;
    });
  return response;
}

export const apiRequest = (request, method, payload) => {
  console.log('request : ', request);
  let authOptions = {};
  // let authOptions = {
  //   method,
  //   url: request,
  //   data: payload,
  //   headers: {
  //     'content-type': 'application/json',
  //   },
  //   json: true,
  // };
  if (method === 'GET') {
    authOptions = {
      method,
      url: request,
      params: payload,
      headers: {
        'content-type': 'application/json',
      },
      // json: true,
    };
  }
  return callApi(authOptions);
};

// export async function callApiFetch(request, authOptions) {
//   const returnVal = {};
//   await fetch(request, authOptions)
//     .then(response => response.json())
//     .then(res => {
//       returnVal.response_type = 'success';
//       returnVal.response = res;
//     })
//     .catch(error => {
//       returnVal.response_type = 'fail';
//       returnVal.response = error.response.data;
//     });
//   return returnVal;
// }

// export const apiRequestFetch = (request, method, payload) => {
//   let authOptions = {
//     method,
//     headers: {
//       Accept: 'application/json',
//       'Content-Type': 'application/json',
//     },
//   };
//   return callApiFetch(`${request}${payload}`, authOptions);
// };
