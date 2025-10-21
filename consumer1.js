import kafkaClient from "./kafkaClient.js";

const consumer1 = kafkaClient.consumer({ groupId: "group-A" });

const run = async () => {
  await consumer1.connect();
  await consumer1.subscribe({ topic: "test-topic", fromBeginning: true });
  await consumer1.run({
    eachMessage: async ({ topic, message }) => {
      console.log(
        ` ${message.value.toString()} | Topic: ${topic} `
      );
    },
  });
};
run().catch((error) => console.log(error));
