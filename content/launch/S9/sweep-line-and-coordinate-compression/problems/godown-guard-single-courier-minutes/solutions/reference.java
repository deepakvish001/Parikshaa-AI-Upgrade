import java.io.*;
import java.util.*;

public class Main {
    // visits[i] = {l, r}. Return the minutes with exactly one courier inside.
    static long watchMinutes(int[][] visits) {
        int n = visits.length;
        int[] in = new int[n];
        int[] out = new int[n];
        for (int i = 0; i < n; i++) {
            in[i] = visits[i][0];
            out[i] = visits[i][1];
        }
        Arrays.sort(in);
        Arrays.sort(out);
        long total = 0;
        int inside = 0, last = 0;
        for (int i = 0, j = 0; j < n; ) {
            boolean enter = i < n && in[i] < out[j];
            int minute = enter ? in[i++] : out[j++];
            if (inside == 1) total += minute - last;  // viz: gap
            inside += enter ? 1 : -1;
            last = minute;
        }
        return total;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int[][] visits = new int[n][2];
        for (int i = 0; i < n; i++) {
            visits[i][0] = in.nextInt();
            visits[i][1] = in.nextInt();
        }
        System.out.println(watchMinutes(visits));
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
