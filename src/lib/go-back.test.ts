import { goBack } from './go-back';

function router(canGoBack: boolean) {
  return { back: jest.fn(), canGoBack: () => canGoBack, replace: jest.fn() };
}

describe('goBack', () => {
  it('goes back to the screen this one was opened from', () => {
    const { back, canGoBack, replace } = router(true);
    goBack({ back, canGoBack, replace });

    expect(back).toHaveBeenCalledTimes(1);
    expect(replace).not.toHaveBeenCalled();
  });

  it('goes to the start where there is none: from a link, or loaded again', () => {
    const { back, canGoBack, replace } = router(false);
    goBack({ back, canGoBack, replace });

    expect(replace).toHaveBeenCalledWith('/');
    expect(back).not.toHaveBeenCalled();
  });
});
