import kafkaClient from "./kafkaClient.js";

const consumer3 = kafkaClient.consumer({ groupId: "group-B" });

const run = async () => {
  await consumer3.connect();
  await consumer3.subscribe({
    topic: "test-topic",
    fromBeginning: true,
  });
  await consumer3.run({
    eachMessage: async ({ topic, message }) => {
      console.log(` ${message.value.toString()} |topic:${topic} `);
    },
  });
};
run().catch((error) => console.log(error));
