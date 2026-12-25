import java.io.*;
import java.util.*;

public class Main {
    // Booking i runs from l[i] up to r[i]. Return {beds, bookings that help}.
    static int[] savingBookings(int n, int[] l, int[] r) {
        long[] events = new long[2 * n];
        for (int i = 0; i < n; i++) {
            events[2 * i] = 2L * l[i] + 1;
            events[2 * i + 1] = 2L * r[i];
        }
        Arrays.sort(events);
        int cur = 0, peak = 0, first = 0, last = 0;
        for (long e : events) {
            int time = (int) (e / 2);
            int change = e % 2 == 1 ? 1 : -1;
            cur += change;  // viz: sweep
            if (cur > peak) {
                peak = cur;
                first = time;
            } else if (change < 0 && cur == peak - 1) {
                last = time;
            }
        }
        int helpful = 0;
        for (int i = 0; i < n; i++)
            if (l[i] <= first && r[i] >= last) helpful++;
        return new int[] {peak, helpful};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[] l = new int[n];
        int[] r = new int[n];
        for (int i = 0; i < n; i++) {
            l[i] = in.nextInt();
            r[i] = in.nextInt();
        }
        int[] answer = savingBookings(n, l, r);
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
