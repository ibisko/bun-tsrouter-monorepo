export namespace GptResponsesResponse {
  export type StreamResponse = {
    type: 'response.completed';
    response: Response;
  };

  type Response = {};
}
