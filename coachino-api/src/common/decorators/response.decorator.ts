import { SetMetadata } from '@nestjs/common';

export const RESPONSE_MESSAGE_KEY = 'response_message';
export const SKIP_TRANSFORM_KEY = 'skip_transform';

// Set a custom success message for an endpoint
export const ResponseMessage = (message: string) =>
  SetMetadata(RESPONSE_MESSAGE_KEY, message);

// Skip global JSON response wrapping (e.g., for HTML or file stream endpoints)
export const SkipTransform = () => SetMetadata(SKIP_TRANSFORM_KEY, true);
