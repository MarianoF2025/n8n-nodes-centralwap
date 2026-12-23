# n8n-nodes-centralwap

This is an n8n community node for [Centralwap](https://centralwap.com), a customer support app that brings web chat, WhatsApp and other channels together, with Cami, an AI assistant that answers first.

[n8n](https://n8n.io/) is a workflow automation platform.

[Installation](#installation) · [Credentials](#credentials) · [Operations](#operations) · [Usage](#usage) · [Compatibility](#compatibility)

## Installation

Follow the [installation guide](https://docs.n8n.io/integrations/community-nodes/installation/) in the n8n community nodes documentation and install `n8n-nodes-centralwap`.

## Credentials

You need a Centralwap account with permission to connect other systems.

1. In Centralwap, go to **Settings › Connect your systems › API keys**.
2. Create a key and choose **For Zapier, Make or n8n**. It is shown only once and lasts one year.
3. In n8n, create a **Centralwap API** credential and paste the key.

You can revoke the key in Centralwap at any time. Its triggers stop right away.

## Operations

### Centralwap Trigger

Starts a workflow when something happens in Centralwap. One node can listen to several events:

- **Conversations:** new, closed, reopened, assigned, handed off by Cami to the team, reply deadline missed.
- **Messages:** new customer message, reply sent.
- **Customers:** new customer, details saved, customer tagged.
- **Tickets:** new ticket, status changed, deadline missed.
- **Sales:** new sale, stage changed, won, lost.
- **Tasks:** new task, task done.

The node registers itself in Centralwap when you activate the workflow and removes itself when you deactivate it. Every notification is signed, and the node rejects the ones that do not come from Centralwap.

### Centralwap

- **Send Message:** to a customer, through the channel of the conversation.
- **Create or Update Customer**
- **Create Ticket**
- **Create Task**
- **Find Customer:** by name, email or phone.
- **Find Conversation:** the conversations of a customer, most recent first.

## Usage

**Open a ticket when Cami hands a conversation off to your team**

1. Add **Centralwap Trigger** and choose *Conversation Handed Off*.
2. Add **Centralwap**, choose *Create Ticket*, write a title, and map **Details** to the handoff summary, **Conversation ID** to the conversation and **Customer ID** to the customer in the event.
3. Activate the workflow.

**Add the leads of a form to Centralwap**

1. Start with the node of your form.
2. Add **Centralwap** and choose *Create or Update Customer*. If a customer with that email or phone already exists, it is updated.

To send a message, use *Find Customer*, then *Find Conversation*, and pass the **Conversation ID** to *Send Message*.

## Compatibility

Tested with n8n 2.50. The Centralwap Trigger needs an n8n instance with a public HTTPS address.

## Resources

- [n8n community nodes documentation](https://docs.n8n.io/integrations/#community-nodes)
- [Centralwap](https://centralwap.com)

## License

[MIT](LICENSE)
