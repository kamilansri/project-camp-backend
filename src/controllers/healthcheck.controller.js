import { ApiResponse } from "../utils/api-response.js";

export const healthcheck = (req,res) => {
     try {
        res
          .status(200)
          .json(new ApiResponse(200, {message:"Server is running"}));

     } catch (error) {
        
     }
}

// export default not working here.
