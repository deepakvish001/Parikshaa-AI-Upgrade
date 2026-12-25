import java.io.*;
import java.util.*;

public class Main {
    // trains[i] = {f, p, r} of service i + 1. Return {arrival minute, service number}.
    static long[] firstArrival(long t, long[][] trains) {
        long best = Long.MAX_VALUE;
        int number = 0;
        for (int i = 0; i < trains.length; i++) {
            long f = trains[i][0], p = trains[i][1], r = trains[i][2];
            long leave = f;
            if (t > f) leave = f + (t - f + p - 1) / p * p;
            long arrive = leave + r;  // viz: train
            if (arrive < best) {
                best = arrive;
                number = i + 1;
            }
        }
        return new long[] {best, number};
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int m = in.nextInt();
        long t = in.nextLong();
        long[][] trains = new long[m][3];
        for (int i = 0; i < m; i++) {
            for (int j = 0; j < 3; j++) trains[i][j] = in.nextLong();
        }
        long[] answer = firstArrival(t, trains);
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
