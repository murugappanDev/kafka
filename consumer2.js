import kafkaClient from "./kafkaClient.js";

const consumer2 = kafkaClient.consumer({ groupId: "group-B" });

const run = async () => {
  await consumer2.connect();
  await consumer2.subscribe({ topic: "test-topic", fromBeginning: true });
  await consumer2.run({
    eachMessage: async ({ topic, message }) => {
      console.log(` ${message.value.toString()} | topic: ${topic}`);
    },
  });
};
run().catch((error)=>error.message)