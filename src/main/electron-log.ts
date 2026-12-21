import { captureLogEvent } from '@sentry/core';
import { format } from 'node:util';

type ElectronLogLevel = 'error' | 'warn' | 'info' | 'verbose' | 'debug' | 'silly';

function sentryLevel(level: string) {
  switch (level) {
    case 'error':
    case 'warn':
    case 'debug':
      return level;
    case 'verbose':
      return 'debug';
    case 'silly':
      return 'trace';
    default:
      return 'info';
  }
}

/** Creates an electron-log main-process transport that forwards messages to Sentry Logs. */
export function createSentryElectronLogTransport(level: ElectronLogLevel | false = 'silly') {
  function transport(message: { level: string; data: unknown[]; scope?: string }): void {
    captureLogEvent({
      level: sentryLevel(message.level),
      message: format(...message.data),
      attributes: {
        'sentry.origin': 'auto.log.electron-log',
        ...(message.scope && { 'electron-log.scope': message.scope }),
      },
    });
  }

  return Object.assign(transport, { level, transforms: [] });
}
