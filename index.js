const Alexa = require('ask-sdk-core');
const listaRespostas = require('./respostas'); // Importa o arquivo separado

const LaunchRequestHandler = {
    canHandle(handlerInput) {
        return Alexa.getRequestType(handlerInput.requestEnvelope) === 'LaunchRequest';
    },
    handle(handlerInput) {
        const indiceAleatorio = Math.floor(Math.random() * listaRespostas.length);
        const falaDeSaida = listaRespostas[indiceAleatorio];
        const perguntaExtra = " <break time='1s'/> Gostaria de ouvir outra reflexão?";

        return handlerInput.responseBuilder
            .speak(falaDeSaida + perguntaExtra)
            .reprompt("Se quiser ouvir mais uma, é só dizer sim.")
            .getResponse();
    }
};

const InspiracaoIntentHandler = {
    canHandle(handlerInput) {
        return Alexa.getRequestType(handlerInput.requestEnvelope) === 'IntentRequest'
            && (Alexa.getIntentName(handlerInput.requestEnvelope) === 'InspiracaoIntent' // Aqui é alterado com o nome da intent
                || Alexa.getIntentName(handlerInput.requestEnvelope) === 'AMAZON.YesIntent');
    },
    handle(handlerInput) {
        const indiceAleatorio = Math.floor(Math.random() * listaRespostas.length);
        const falaDeSaida = listaRespostas[indiceAleatorio];
        const perguntaExtra = " <break time='1s'/> Quer ouvir mais uma?";

        return handlerInput.responseBuilder
            .speak(falaDeSaida + perguntaExtra)
            .reprompt("Deseja outra reflexão?")
            .getResponse();
    }
};

const CancelAndStopIntentHandler = {
    canHandle(handlerInput) {
        return Alexa.getRequestType(handlerInput.requestEnvelope) === 'IntentRequest'
            && (Alexa.getIntentName(handlerInput.requestEnvelope) === 'AMAZON.CancelIntent'
                || Alexa.getIntentName(handlerInput.requestEnvelope) === 'AMAZON.StopIntent'
                || Alexa.getIntentName(handlerInput.requestEnvelope) === 'AMAZON.NoIntent');
    },
    handle(handlerInput) {
        return handlerInput.responseBuilder
            .speak("Tenha um ótimo dia!")
            .getResponse();
    }
};

const ErrorHandler = {
    canHandle() { return true; },
    handle(handlerInput, error) {
        console.log(`Error handled: ${error.message}`);
        return handlerInput.responseBuilder
            .speak("Desculpe, tive um problema. Pode repetir?")
            .reprompt("Pode repetir?")
            .getResponse();
    }
};

exports.handler = Alexa.SkillBuilders.custom()
    .addRequestHandlers(
        LaunchRequestHandler,
        InspiracaoIntentHandler, // Esse agora cuida do pedido original E do "Sim"
        CancelAndStopIntentHandler // Esse cuida do "Não", "Parar" ou "Cancelar"
    )
    .addErrorHandlers(ErrorHandler)
    .lambda();