import {Kafka} from "kafkajs"

const kafkaClient = new Kafka({
  clientId: "myclient-id",
  brokers: ["localhost:29092"],
});
export default kafkaClient;