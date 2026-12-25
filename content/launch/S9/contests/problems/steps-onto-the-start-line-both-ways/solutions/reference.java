import java.io.*;
import java.util.*;

public class Main {
    static long lineTouches(int n, int L, int[] moves) {
        long at = 0, beeps = 0;
        for (int move : moves) {
            long to = at + move;
            if (move > 0) {
                beeps += Math.floorDiv(to, (long) L) - Math.floorDiv(at, (long) L);  // viz: ahead
            } else {
                beeps += Math.floorDiv(at - 1, (long) L) - Math.floorDiv(to - 1, (long) L);  // viz: back
            }
            at = to;
        }
        return beeps;
    }

    public static void main(String[] args) throws IOException {
        In in = new In();
        int n = in.nextInt();
        int L = in.nextInt();
        int[] moves = new int[n];
        for (int i = 0; i < n; i++) moves[i] = in.nextInt();
        System.out.println(lineTouches(n, L, moves));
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
