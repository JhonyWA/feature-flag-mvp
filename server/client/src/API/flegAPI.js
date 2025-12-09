export function getFlegListAPI() {
  return new Promise((resolve, reject) => {
    fetch('/api/flag')
      .then(async (response) => {
        const contentType = response.headers.get('content-type') || '';
        let body;

        if (contentType.includes('application/json')) {
          body = await response.json();
        } else {
          body = await response.text();
        }

        if (response.ok) {
          resolve(body);
        } else {
          const message =
            typeof body === 'string'
              ? body
              : body?.message || 'Unexpected server error';

          reject({
            status: response.status,
            message,
          });
        }
      })
      .catch((error) => {
        reject({
          status: 0,
          message: 'Network error: ' + (error?.message || 'Unknown error'),
        });
      });
  });
}

export function editFlegAPI(key, data) {
  return new Promise((resolve, reject) => {
    fetch(`/api/flag/${key}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    })
      .then(async (response) => {
        const contentType = response.headers.get('content-type') || '';
        let body;

        if (contentType.includes('application/json')) {
          body = await response.json();
        } else {
          body = await response.text();
        }

        if (response.ok) {
          resolve(body);
        } else {
          const message =
            typeof body === 'string'
              ? body
              : body?.message || 'Unexpected server error';

          reject({
            status: response.status,
            message,
          });
        }
      })
      .catch((error) => {
        reject({
          status: 0,
          message: 'Network error: ' + (error?.message || 'Unknown error'),
        });
      });
  });
}

export function createFlegAPI(data) {
  return new Promise((resolve, reject) => {
    fetch('/api/flag', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    })
      .then(async (response) => {
        const contentType = response.headers.get('content-type') || '';
        let body;

        if (contentType.includes('application/json')) {
          body = await response.json();
        } else {
          body = await response.text();
        }

        if (response.ok) {
          resolve(body);
        } else {
          const message =
            typeof body === 'string'
              ? body
              : body?.message || 'Unexpected server error';

          reject({
            status: response.status,
            message,
          });
        }
      })
      .catch((error) => {
        reject({
          status: 0,
          message: 'Network error: ' + (error?.message || 'Unknown error'),
        });
      });
  });
}

export function getFlegByKeyAPI(key) {
  return new Promise((resolve, reject) => {
    fetch(`/api/flag/${key}`).then(response=>{
      if(response.ok){
        response.json().then(data=>{
          resolve(data)
        })
      }else{
        response.text().then(res=>{
          reject({status: response.status, message: res})
        })
      }
    }).catch(error=>{
      reject({status: 0, message: 'Network error: ' + (error?.message || 'Unknown error')})
    })
  })
}

export function deleteFlagAPI(key){
  return new Promise((resolve,reject)=>{
    fetch(`/api/flag/${key}`,{
      method:'DELETE'
    }).then(response=>{
      if(response.ok){
        resolve()
      }else{
        response.text(res=>{
          reject({status: response.status, message: res})
        })
      }
    }).catch(error=>{
      reject({status: 0, message: 'Network error: ' + (error?.message || 'Unknown error')})
    })
  })
}