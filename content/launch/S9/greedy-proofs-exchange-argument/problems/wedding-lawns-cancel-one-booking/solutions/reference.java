import java.io.*;
import java.util.*;

public class Main {
    static int[] cancelOne(int[] s, int[] e) {
        int n = s.length;
        long[] events = new long[2 * n];
        for (int i = 0; i < n; i++) {
            events[2 * i] = 2L * s[i] + 1;
            events[2 * i + 1] = 2L * e[i];
        }
        Arrays.sort(events);
        int running = 0, peak = 0;
        long first = 0, last = 0;
        for (int k = 0; k < 2 * n; k++) {
            int step = events[k] % 2 == 1 ? 1 : -1;
            running += step;  // viz: event
            if (running > peak) {
                peak = running;
                first = events[k] / 2;
                last = events[k + 1] / 2;
            } else if (running == peak && step == 1) {
                last = events[k + 1] / 2;
            }
        }
        int covering = 0;
        for (int i = 0; i < n; i++)
            if (s[i] <= first && e[i] >= last) covering++;
        if (covering > 0) return new int[] {peak - 1, covering};
        return new int[] {peak, n};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] s = new int[n], e = new int[n];
        for (int i = 0; i < n; i++) {
            s[i] = in.nextInt();
            e[i] = in.nextInt();
        }
        int[] answer = cancelOne(s, e);
        System.out.println(answer[0] + " " + answer[1]);
    }
}

// Reads numbers fast. You only call in.nextInt() / in.nextLong() / in.next().
class In {
    private final BufferedReader br = new BufferedReader(new InputStreamReader(System.in));
    private StringTokenizer st;

    String next() throws IOException {
        while (st == null || !st.hasMoreTokens()) st = new StringTokenizer(br.readLine());
        return st.nextToken();
    }

    int nextInt() throws IOException { return Integer.parseInt(next()); }

    long nextLong() throws IOException { return Long.parseLong(next()); }
}
