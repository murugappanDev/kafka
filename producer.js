import kafkaClient from "./kafkaClient.js";
const producer = kafkaClient.producer();
const run = async () => {
  await producer.connect();
  for (let i = 1; i <= 10; i++) {
    await producer.send({
      topic: "test-topic",
      messages: [
        {
          value: `Message number ${i}`,
        },
      ],
    });
    console.log(`Sent message ${i}`);
  }

  await producer.disconnect();
};
run().catch((error) => console.log(error));
