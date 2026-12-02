import { Board } from '@/zods/boards';
import { ToolheadHelper } from '@/helpers/toolhead';

export const getBoardSerialPath = (board: Board, toolhead?: ToolheadHelper<any> | null): string => {
	if (board.isHost && 'serialPath' in board && board.serialPath != null) {
		return board.serialPath;
	}
	return '/dev/RatOS/' + getBoardChipId(board, toolhead);
};

export const getBoardChipId = (board: Board, toolhead?: ToolheadHelper<any> | null): string => {
	if (board.isHost) {
		throw new Error('Cannot get chip ID for a host board');
	}
	return board.id + (toolhead ? `-${toolhead.getSerialSuffix()}` : '');
};

/**
 * Extra lines for fan sections on the dedicated 4-pin fan headers of the given board.
 * Boards with `fourPinFanZeroSpeedPwmHigh` keep the PWM signal high while the fan is off
 * (fan option `zero_speed_pwm_high`, only supported by the Hopfenschorsch/klipper fork).
 */
export const getFourPinFanExtraLines = (board?: Board | null): string[] => {
	return board?.fourPinFanZeroSpeedPwmHigh === true ? ['zero_speed_pwm_high: True'] : [];
};
