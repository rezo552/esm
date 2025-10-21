class SubscribersController {
    constructor(db) {
        this.db = db;
    }

    async getSubscribers(req, res) {
        try {
            const subscribers = await this.db.query('SELECT username, domain, password FROM subscriber');
            res.render('index', { subscribers });
        } catch (error) {
            res.status(500).send('Error retrieving subscribers');
        }
    }

    async addSubscriber(req, res) {
        const { username, domain, password } = req.body;
        try {
            await this.db.query('INSERT INTO subscriber (username, domain, password) VALUES (?, ?, ?)', [username, domain, password]);
            res.redirect('/');
        } catch (error) {
            res.status(500).send('Error adding subscriber');
        }
    }

    async editSubscriber(req, res) {
        const { id, username, domain, password } = req.body;
        try {
            await this.db.query('UPDATE subscriber SET username = ?, domain = ?, password = ? WHERE id = ?', [username, domain, password, id]);
            res.redirect('/');
        } catch (error) {
            res.status(500).send('Error updating subscriber');
        }
    }

    async deleteSubscriber(req, res) {
        const { id } = req.params;
        try {
            await this.db.query('DELETE FROM subscriber WHERE id = ?', [id]);
            res.redirect('/');
        } catch (error) {
            res.status(500).send('Error deleting subscriber');
        }
    }
}

module.exports = SubscribersController;