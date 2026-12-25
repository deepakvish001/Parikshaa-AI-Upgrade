import java.io.*;
import java.util.*;

public class Main {
    // times[i] is "HH:MM". Return {days, minutes}.
    static long[] logSpan(String[] times) {
        long days = 1, passed = 0;
        int before = Integer.parseInt(times[0].substring(0, 2)) * 60 + Integer.parseInt(times[0].substring(3));
        for (int i = 1; i < times.length; i++) {
            int now = Integer.parseInt(times[i].substring(0, 2)) * 60 + Integer.parseInt(times[i].substring(3));
            if (now <= before) {
                days++;
                passed += 1440;
            }
            passed += now - before;  // viz: gap
            before = now;
        }
        return new long[] {days, passed};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        String[] times = new String[n];
        for (int i = 0; i < n; i++) times[i] = in.next();
        long[] answer = logSpan(times);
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
