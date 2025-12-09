export function listByFlagKeyAPI(flagkey,page,limit){
    return new Promise((resolve, reject) => {
        fetch(`/api/flag/${flagkey}/feedback?page=${page}&limit=${limit}`).then(response=>{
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

export function deleteFeedbackAPI(flagkey,feedbackId){
    return new Promise((resolve, reject) => {
        fetch(`/api/flag/${flagkey}/feedback/${feedbackId}`,{
            method: 'DELETE'
        }).then(response=>{
            if(response.ok){
                resolve()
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