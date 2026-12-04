package com.example.board.service;

import lombok.RequiredArgsConstructor;
import org.springframework.cache.CacheManager;
import org.springframework.scheduling.concurrent.ThreadPoolTaskScheduler;
import org.springframework.stereotype.Service;

import java.time.Duration;
import java.util.concurrent.ScheduledFuture;
import java.util.concurrent.ThreadPoolExecutor;

@Service
@RequiredArgsConstructor
public class SchedulerService {

    private ScheduledFuture<?> scheduledFuture;
    private final ThreadPoolTaskScheduler taskScheduler;
    private final BoardService boardService;
    private final CacheManager cacheManager;
    private final ThreadPoolExecutor cacheThread;

    public synchronized void startScheduler() {
        if (scheduledFuture == null) {
            scheduledFuture = taskScheduler.scheduleAtFixedRate(() -> boardService.cacheHandler("reload", null), Duration.ofSeconds(60));
        }
    }

    public synchronized void stopScheduler() {
        if (scheduledFuture != null) {
            scheduledFuture.cancel(false);
            scheduledFuture = null;
            cacheThread.getQueue().clear();
            cacheManager.getCache("ltBoardList").clear();
        }
    }

    public boolean runningScheduler() {
        if (scheduledFuture == null || scheduledFuture.isDone()) {
            return false;
        }
        return true;
    }

}