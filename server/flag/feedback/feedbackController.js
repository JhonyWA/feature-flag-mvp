import { createFeedbackDB, listFeedbackByFlagIdDB,deleteFeedbackDB } from "./feedbackDB.js";
import { feedbackRegisterValidate } from "./feedbackValidate.js";

const feedbackController = {
    register: async function(req,res){
        let {error} = feedbackRegisterValidate(req.body);
        if(error){ return res.status(400).send(error.message)}

        try{
            const newFeedback = await createFeedbackDB({...req.body,flag_id: req.flag.id});
            return res.status(201).json(newFeedback);
        }catch(err){
            console.error("Internal error:", err);
            res.status(500).json({ message: "Internal server error" });
        }
    },

    listByFlagId: async function (req, res) {
    try {
      // page e limit vêm da query string ?page=1&limit=10
      let { page = 1, limit = 10 } = req.query;

      page = parseInt(page, 10);
      limit = parseInt(limit, 10);

      if (isNaN(page) || page < 1) page = 1;
      if (isNaN(limit) || limit < 1) limit = 10;
      if (limit > 100) limit = 100; // evita abusos

      const offset = (page - 1) * limit;

      const { items, total } = await listFeedbackByFlagIdDB(req.flag.id, {
        limit,
        offset,
      });

      const totalPages = total > 0 ? Math.ceil(total / limit) : 1;

      return res.status(200).json({
        data: items,
        pagination: {
          page,
          limit,
          total,
          totalPages,
        },
      });
    } catch (err) {
      console.error('Internal error (listByFlagId):', err);
      return res
        .status(500)
        .json({ message: 'Internal server error' });
    }
  },

    delete: async function(req,res){
        const { id } = req.params;
        try{
            const deletedFeedback = await deleteFeedbackDB(id);
            if(!deletedFeedback){
                return res.status(404).json({ message: "Feedback not found" });
            }
            return res.status(200).json(deletedFeedback);
        }catch(err){
            console.error("Internal error:", err);
            res.status(500).json({ message: "Internal server error" });
        }
    },

    
}

export default feedbackController;