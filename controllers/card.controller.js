import Card from "../models/Card.models.js";
export const AddCard = async (req, res) => {

    try {
        const card = new Card({
            ...req.body,
            userId: req.user.id
        });
        await card.save();
        res.status(201).send(card);
    } catch (error) {
        res.status(400).send(error);
    }

}


export const getCard = async (req, res) => {
    try {
        const cards = await Card.find({ userId: req.user.id });
        res.send(cards);
    } catch (error) {
        res.status(500).send();
    }
}


export const updateCard = async (req, res) => {
    const updates = Object.keys(req.body);
    const allowedUpdates = ['nickname', 'isDefault', 'billingAddress'];
    const isValidOperation = updates.every(update => allowedUpdates.includes(update));

    if (!isValidOperation) {
        return res.status(400).send({ error: 'Invalid updates!' });
    }

    try {
        const card = await Card.findOne({ _id: req.params.id, userId: req.user.id });

        if (!card) {
            return res.status(404).send();
        }

        updates.forEach(update => card[update] = req.body[update]);
        await card.save();
        res.send(card);
    } catch (error) {
        res.status(400).send(error);
    }


}

export const DeleteCard = async (req, res) => {

    try {
        const card = await Card.findOneAndDelete({ 
          _id: req.params.id, 
          userId: req.user.id 
        });
    
        if (!card) {
          return res.status(404).send();
        }
    
        res.send(card);
      } catch (error) {
        res.status(500).send();
      }
   

}