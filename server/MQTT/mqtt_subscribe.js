var mqtt = require('mqtt')

var options = {
    host: '0c06c5714f6b4f1b8bbf6f20de94526c.s1.eu.hivemq.cloud',
    port: 8883,
    protocol: 'mqtts',
    username: 'wateryourplants',
    password: 'WaterYourPlants5'
}

// initialize the MQTT client
var client = mqtt.connect(options);

// setup the callbacks
client.on('connect', function () {
    console.log('Connected');
});

client.on('error', function (error) {
    console.log(error);
});

client.on('message', function (topic, message) {
    // called each time a message is received
    console.log(message.toString());
});

// subscribe to topic 'my/test/topic'
client.subscribe('pico/humidity');

// publish message 'Hello' to topic 'my/test/topic'
client.publish('pico/humidity', 'Hello');